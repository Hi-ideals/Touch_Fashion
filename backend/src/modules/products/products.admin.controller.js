const prisma = require("../../shared/lib/prisma");
const asyncHandler = require("../../shared/utils/asyncHandler");
const ApiError = require("../../shared/utils/ApiError");

exports.list = asyncHandler(async (req, res) => {
  let where = {};
  if (req.query.categoryId) {
    const id = Number(req.query.categoryId);
    const subs = await prisma.category.findMany({ where: { parentId: id }, select: { id: true } });
    where = { categoryId: { in: [id, ...subs.map((s) => s.id)] } };
  }
  const products = await prisma.product.findMany({
    where,
    include: { category: { include: { parent: true } } },
    orderBy: { sortOrder: "asc" },
  });
  res.json(products);
});

exports.getOne = asyncHandler(async (req, res) => {
  const product = await prisma.product.findUnique({
    where: { id: Number(req.params.id) },
    include: { category: { include: { parent: true } }, images: { orderBy: { sortOrder: "asc" } } },
  });
  if (!product) throw new ApiError(404, "Product not found");
  res.json(product);
});

exports.create = asyncHandler(async (req, res) => {
  const category = await prisma.category.findUnique({ where: { id: req.body.categoryId } });
  if (!category) throw new ApiError(422, "Invalid categoryId");

  const product = await prisma.product.create({ data: req.body });
  res.status(201).json(product);
});

exports.update = asyncHandler(async (req, res) => {
  if (req.body.categoryId) {
    const category = await prisma.category.findUnique({ where: { id: req.body.categoryId } });
    if (!category) throw new ApiError(422, "Invalid categoryId");
  }

  const product = await prisma.product
    .update({ where: { id: Number(req.params.id) }, data: req.body })
    .catch(() => null);
  if (!product) throw new ApiError(404, "Product not found");
  res.json(product);
});

exports.remove = asyncHandler(async (req, res) => {
  await prisma.product.delete({ where: { id: Number(req.params.id) } }).catch(() => {
    throw new ApiError(404, "Product not found");
  });
  res.status(204).send();
});

exports.addImage = asyncHandler(async (req, res) => {
  const productId = Number(req.params.id);
  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product) throw new ApiError(404, "Product not found");

  if (!req.body.img) throw new ApiError(422, "img is required");

  const image = await prisma.productImage.create({
    data: {
      productId,
      img: req.body.img,
      sortOrder: req.body.sortOrder ?? 0,
    },
  });
  res.status(201).json(image);
});

exports.removeImage = asyncHandler(async (req, res) => {
  await prisma.productImage
    .delete({ where: { id: Number(req.params.imageId) } })
    .catch(() => {
      throw new ApiError(404, "Image not found");
    });
  res.status(204).send();
});
