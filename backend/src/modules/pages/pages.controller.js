const prisma = require("../../shared/lib/prisma");
const asyncHandler = require("../../shared/utils/asyncHandler");
const ApiError = require("../../shared/utils/ApiError");

exports.getPageByKey = asyncHandler(async (req, res) => {
  const page = await prisma.page.findUnique({ where: { key: req.params.key } });
  if (!page) {
    throw new ApiError(404, "Page content not found");
  }
  res.json(page);
});
