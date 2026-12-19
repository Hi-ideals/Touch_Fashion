const express = require("express");
const router = express.Router();
const prisma = require("../../shared/lib/prisma");
const { buildCrud } = require("../../shared/utils/crudFactory");
const { requireAuth } = require("../../shared/middleware/auth");
const { validateBody } = require("../../shared/middleware/validate");
const { categorySchema } = require("./categories.schema");
const ApiError = require("../../shared/utils/ApiError");
const asyncHandler = require("../../shared/utils/asyncHandler");

const crud = buildCrud(prisma.category, { notFoundMessage: "Category not found" });

router.use(requireAuth);

// Every category, main and sub, with how many products and sub-categories it has.
router.get(
  "/",
  asyncHandler(async (req, res) => {
    const categories = await prisma.category.findMany({
      include: { _count: { select: { products: true, children: true } } },
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    });
    res.json(categories);
  })
);
router.get("/:id", crud.getOne);

// There are two levels: a main category, and sub-categories under it.
const checkParent = asyncHandler(async (req, res, next) => {
  const { parentId } = req.body;
  if (parentId === undefined || parentId === null) return next();

  const id = req.params.id ? Number(req.params.id) : null;
  if (id && parentId === id) throw new ApiError(422, "A category cannot be its own parent.");

  const parent = await prisma.category.findUnique({ where: { id: parentId } });
  if (!parent) throw new ApiError(422, "The main category was not found.");
  if (parent.parentId) throw new ApiError(422, "Sub-categories can only be added under a main category.");

  if (id && (await prisma.category.count({ where: { parentId: id } })) > 0) {
    throw new ApiError(422, "This category has sub-categories, so it cannot become a sub-category itself.");
  }
  next();
});

router.post("/", validateBody(categorySchema), checkParent, crud.create);
router.put("/:id", validateBody(categorySchema.partial()), checkParent, crud.update);

// Deleting a category cascades to its products (schema: onDelete: Cascade),
// so block it while products or sub-categories still exist instead of letting
// one click wipe out a whole catalog by accident.
router.delete(
  "/:id",
  asyncHandler(async (req, res, next) => {
    const id = Number(req.params.id);
    const subCount = await prisma.category.count({ where: { parentId: id } });
    if (subCount > 0) {
      throw new ApiError(409, `Cannot delete: this category still has ${subCount} sub-category(ies). Delete or move them first.`);
    }
    const productCount = await prisma.product.count({ where: { categoryId: id } });
    if (productCount > 0) {
      throw new ApiError(
        409,
        `Cannot delete: this category still has ${productCount} product(s). Move or delete them first.`
      );
    }
    next();
  }),
  crud.remove
);

module.exports = router;
