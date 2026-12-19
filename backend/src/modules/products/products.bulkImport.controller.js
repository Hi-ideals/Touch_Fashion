const ExcelJS = require("exceljs");
const fs = require("fs/promises");
const prisma = require("../../shared/lib/prisma");
const asyncHandler = require("../../shared/utils/asyncHandler");
const ApiError = require("../../shared/utils/ApiError");
const slugify = require("../../shared/utils/slugify");
const { publicPathFor } = require("../../shared/middleware/upload");

const HEADERS = [
  "Category Slug",
  "Product Name",
  "Product Slug",
  "Image Filename",
  "Description",
  "Min Order Qty",
  "Delivery Days",
  "Sort Order",
  "Active",
];

exports.downloadTemplate = asyncHandler(async (req, res) => {
  const all = await prisma.category.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    select: { id: true, slug: true, displayName: true, parentId: true },
  });
  // Each main category is followed by its sub-categories, named "Main > Sub".
  const categories = all
    .filter((c) => !c.parentId)
    .flatMap((main) => [
      main,
      ...all
        .filter((c) => c.parentId === main.id)
        .map((c) => ({ ...c, displayName: main.displayName + " > " + c.displayName })),
    ]);

  const workbook = new ExcelJS.Workbook();

  const sheet = workbook.addWorksheet("Products");
  sheet.addRow(HEADERS);
  sheet.getRow(1).font = { bold: true };
  sheet.columns = [
    { width: 20 }, { width: 28 }, { width: 28 }, { width: 24 },
    { width: 40 }, { width: 14 }, { width: 16 }, { width: 10 }, { width: 10 },
  ];
  sheet.addRow([
    categories[0]?.slug || "school-uniforms",
    "Navy Blue Formal Shirt Set",
    "navy-blue-formal-shirt-set",
    "navy-shirt-1.jpg",
    "Premium navy blue formal shirt with matching trousers, suitable for bulk institutional orders.",
    "100 pieces",
    "15-20 working days",
    "0",
    "TRUE",
  ]);

  const refSheet = workbook.addWorksheet("Valid Category Slugs");
  refSheet.addRow(["Category Slug", "Display Name"]).font = { bold: true };
  refSheet.getRow(1).font = { bold: true };
  refSheet.columns = [{ width: 24 }, { width: 28 }];
  categories.forEach((c) => refSheet.addRow([c.slug, c.displayName]));

  res.setHeader(
    "Content-Type",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  );
  res.setHeader("Content-Disposition", 'attachment; filename="product-bulk-import-template.xlsx"');
  await workbook.xlsx.write(res);
  res.end();
});

function readCell(row, index) {
  const cell = row.getCell(index);
  const value = cell.value;
  if (value === null || value === undefined) return "";
  if (typeof value === "object" && value.text) return String(value.text).trim();
  return String(value).trim();
}

function parseBool(value, fallback = true) {
  if (value === "") return fallback;
  return /^(true|yes|1|active)$/i.test(value);
}

exports.bulkImport = asyncHandler(async (req, res) => {
  const excelFile = req.files?.file?.[0];
  const imageFiles = req.files?.images || [];

  if (!excelFile) {
    throw new ApiError(422, "Please attach the filled-in Excel file (field: file)");
  }

  const imageByOriginalName = new Map();
  for (const f of imageFiles) {
    imageByOriginalName.set(f.originalname, publicPathFor(f.filename));
  }

  const categories = await prisma.category.findMany();
  const categoryBySlug = new Map(categories.map((c) => [c.slug, c]));

  let workbook;
  try {
    workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(excelFile.path);
  } catch {
    throw new ApiError(422, "Could not read the Excel file - make sure it's a valid .xlsx file");
  } finally {
    // The sheet itself is only needed transiently - it isn't an image and
    // has no business staying in the public uploads folder afterwards.
    await fs.unlink(excelFile.path).catch(() => {});
  }

  const sheet = workbook.worksheets[0];
  if (!sheet) {
    throw new ApiError(422, "The Excel file has no sheets");
  }

  const results = [];
  const usedSlugs = new Set();
  let rowNumber = 0;

  sheet.eachRow((row, rowIdx) => {
    if (rowIdx === 1) return; // header
    rowNumber = rowIdx;

    const categorySlug = readCell(row, 1);
    const name = readCell(row, 2);
    let slug = readCell(row, 3);
    const imageFilename = readCell(row, 4);
    const description = readCell(row, 5);
    const minOrderQty = readCell(row, 6);
    const deliveryDays = readCell(row, 7);
    const sortOrderRaw = readCell(row, 8);
    const activeRaw = readCell(row, 9);

    // Skip fully blank rows.
    if (!categorySlug && !name && !imageFilename) return;

    const rowResult = { row: rowIdx, name: name || "(no name)" };

    const category = categoryBySlug.get(categorySlug);
    if (!category) {
      rowResult.status = "failed";
      rowResult.error = `Unknown category slug "${categorySlug}". See the "Valid Category Slugs" sheet.`;
      results.push(rowResult);
      return;
    }
    if (!name) {
      rowResult.status = "failed";
      rowResult.error = "Product Name is required.";
      results.push(rowResult);
      return;
    }

    slug = slug ? slugify(slug) : slugify(name);
    if (usedSlugs.has(slug)) {
      rowResult.status = "failed";
      rowResult.error = `Duplicate slug "${slug}" within this file.`;
      results.push(rowResult);
      return;
    }

    let img = "";
    if (imageFilename) {
      if (imageFilename.startsWith("/images/")) {
        img = imageFilename; // already a server path, e.g. from a previous upload
      } else if (imageByOriginalName.has(imageFilename)) {
        img = imageByOriginalName.get(imageFilename);
      } else {
        rowResult.status = "failed";
        rowResult.error = `Image "${imageFilename}" was not found among the images you attached.`;
        results.push(rowResult);
        return;
      }
    } else {
      rowResult.status = "failed";
      rowResult.error = "Image Filename is required.";
      results.push(rowResult);
      return;
    }

    usedSlugs.add(slug);
    rowResult.status = "pending";
    rowResult.data = {
      categoryId: category.id,
      name,
      slug,
      img,
      description: description || null,
      minOrderQty: minOrderQty || null,
      deliveryDays: deliveryDays || null,
      sortOrder: sortOrderRaw ? Number(sortOrderRaw) || 0 : 0,
      isActive: parseBool(activeRaw, true),
    };
    results.push(rowResult);
  });

  let created = 0;
  let updated = 0;
  let failed = 0;

  for (const r of results) {
    if (r.status === "failed") {
      failed++;
      continue;
    }
    try {
      const existing = await prisma.product.findUnique({ where: { slug: r.data.slug } });
      if (existing) {
        await prisma.product.update({ where: { slug: r.data.slug }, data: r.data });
        r.status = "updated";
        updated++;
      } else {
        await prisma.product.create({ data: r.data });
        r.status = "created";
        created++;
      }
      delete r.data;
    } catch (err) {
      r.status = "failed";
      r.error = "Database error while saving this row.";
      delete r.data;
      failed++;
    }
  }

  res.json({
    totalRows: results.length,
    created,
    updated,
    failed,
    rows: results,
  });
});
