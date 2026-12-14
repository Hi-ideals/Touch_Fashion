const prisma = require("../../shared/lib/prisma");
const asyncHandler = require("../../shared/utils/asyncHandler");

exports.listHeroSlides = asyncHandler(async (req, res) => {
  const slides = await prisma.heroSlide.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
  });
  res.json(slides);
});
