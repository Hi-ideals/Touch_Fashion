const prisma = require("../../shared/lib/prisma");
const asyncHandler = require("../../shared/utils/asyncHandler");

// Lowest order number first; items with the same number show newest first.
const ORDER = [{ sortOrder: "asc" }, { id: "desc" }];

exports.listGallery = asyncHandler(async (req, res) => {
  const items = await prisma.galleryItem.findMany({ where: { isActive: true }, orderBy: ORDER });
  res.json(items);
});

exports.listAll = asyncHandler(async (req, res) => {
  const items = await prisma.galleryItem.findMany({ orderBy: ORDER });
  res.json(items);
});
