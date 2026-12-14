const prisma = require("../../shared/lib/prisma");
const asyncHandler = require("../../shared/utils/asyncHandler");
const ApiError = require("../../shared/utils/ApiError");

exports.listProductsByCategory = asyncHandler(async (req, res) => {
  const category = await prisma.category.findUnique({ where: { slug: req.params.categorySlug } });
  if (!category || !category.isActive) {
    throw new ApiError(404, "Category not found");
  }

  const products = await prisma.product.findMany({
    where: { categoryId: category.id, isActive: true },
    orderBy: { sortOrder: "asc" },
  });

  res.json({ category, products });
});

exports.getProductBySlug = asyncHandler(async (req, res) => {
  const product = await prisma.product.findUnique({
    where: { slug: req.params.productSlug },
    include: { category: true, images: { orderBy: { sortOrder: "asc" } } },
  });

  if (
    !product ||
    !product.isActive ||
    product.category.slug !== req.params.categorySlug
  ) {
    throw new ApiError(404, "Product not found");
  }

  res.json(product);
});
