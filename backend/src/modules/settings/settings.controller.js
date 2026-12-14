const prisma = require("../../shared/lib/prisma");
const asyncHandler = require("../../shared/utils/asyncHandler");

exports.getSettings = asyncHandler(async (req, res) => {
  const settings = await prisma.settings.findUnique({ where: { id: 1 } });
  res.json(settings || {});
});
