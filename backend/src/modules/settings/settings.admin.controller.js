const prisma = require("../../shared/lib/prisma");
const asyncHandler = require("../../shared/utils/asyncHandler");

exports.get = asyncHandler(async (req, res) => {
  const settings = await prisma.settings.findUnique({ where: { id: 1 } });
  res.json(settings || {});
});

exports.update = asyncHandler(async (req, res) => {
  // The settings row (id=1) is created once by the seed script and always
  // exists afterwards, so a plain update is enough here.
  const settings = await prisma.settings.update({
    where: { id: 1 },
    data: req.body,
  });
  res.json(settings);
});
