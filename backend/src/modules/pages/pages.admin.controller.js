const prisma = require("../../shared/lib/prisma");
const asyncHandler = require("../../shared/utils/asyncHandler");
const ApiError = require("../../shared/utils/ApiError");

exports.list = asyncHandler(async (req, res) => {
  const pages = await prisma.page.findMany({ orderBy: { key: "asc" } });
  res.json(pages);
});

exports.getByKey = asyncHandler(async (req, res) => {
  const page = await prisma.page.findUnique({ where: { key: req.params.key } });
  if (!page) throw new ApiError(404, "Page not found");
  res.json(page);
});

exports.upsert = asyncHandler(async (req, res) => {
  const { key } = req.params;
  const { title, content } = req.body;
  const page = await prisma.page.upsert({
    where: { key },
    update: { title, content },
    create: { key, title, content },
  });
  res.json(page);
});

exports.remove = asyncHandler(async (req, res) => {
  await prisma.page.delete({ where: { key: req.params.key } }).catch(() => {
    throw new ApiError(404, "Page not found");
  });
  res.status(204).send();
});
