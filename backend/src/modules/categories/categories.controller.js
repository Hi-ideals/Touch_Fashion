const prisma = require("../../shared/lib/prisma");
const asyncHandler = require("../../shared/utils/asyncHandler");
const ApiError = require("../../shared/utils/ApiError");

// Only visible sub-categories are ever sent to the website.
const ACTIVE_CHILDREN = { where: { isActive: true }, orderBy: [{ sortOrder: "asc" }, { id: "asc" }] };

// Main categories, each with its visible sub-categories under `children`.
exports.listCategories = asyncHandler(async (req, res) => {
  const categories = await prisma.category.findMany({
    where: { isActive: true, parentId: null },
    include: { children: ACTIVE_CHILDREN },
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });
  res.json(categories);
});

exports.getCategoryBySlug = asyncHandler(async (req, res) => {
  const category = await prisma.category.findUnique({
    where: { slug: req.params.slug },
    include: { children: ACTIVE_CHILDREN, parent: { include: { children: ACTIVE_CHILDREN } } },
  });
  // A sub-category is hidden along with its main category.
  if (!category || !category.isActive || (category.parent && !category.parent.isActive)) {
    throw new ApiError(404, "Category not found");
  }
  res.json(category);
});

exports.ACTIVE_CHILDREN = ACTIVE_CHILDREN;
