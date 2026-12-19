const prisma = require("../../shared/lib/prisma");
const asyncHandler = require("../../shared/utils/asyncHandler");
const ApiError = require("../../shared/utils/ApiError");
const { ACTIVE_CHILDREN } = require("../categories/categories.controller");

exports.listProductsByCategory = asyncHandler(async (req, res) => {
  const category = await prisma.category.findUnique({
    where: { slug: req.params.categorySlug },
    include: { children: ACTIVE_CHILDREN, parent: { include: { children: ACTIVE_CHILDREN } } },
  });
  if (!category || !category.isActive || (category.parent && !category.parent.isActive)) {
    throw new ApiError(404, "Category not found");
  }

  // A main category lists its own products and those of its visible sub-categories.
  const categoryIds = [category.id, ...category.children.map((child) => child.id)];
  const products = await prisma.product.findMany({
    where: { categoryId: { in: categoryIds }, isActive: true },
    include: { category: { select: { slug: true, displayName: true } } },
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });

  res.json({ category, products });
});

exports.getProductBySlug = asyncHandler(async (req, res) => {
  const product = await prisma.product.findUnique({
    where: { slug: req.params.productSlug },
    include: { category: { include: { parent: true } }, images: { orderBy: { sortOrder: "asc" } } },
  });

  // The product URL works under its own category, and under that category's
  // main category too, so links made before a product was moved keep working.
  const { categorySlug } = req.params;
  if (
    !product ||
    !product.isActive ||
    (product.category.slug !== categorySlug && product.category.parent?.slug !== categorySlug)
  ) {
    throw new ApiError(404, "Product not found");
  }

  res.json(product);
});
