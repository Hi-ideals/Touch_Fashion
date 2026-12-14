const express = require("express");
const router = express.Router();
const prisma = require("../../shared/lib/prisma");
const { buildCrud } = require("../../shared/utils/crudFactory");
const { requireAuth, requireRole } = require("../../shared/middleware/auth");
const { validateBody } = require("../../shared/middleware/validate");
const { categorySchema } = require("./categories.schema");
const ApiError = require("../../shared/utils/ApiError");
const asyncHandler = require("../../shared/utils/asyncHandler");

const crud = buildCrud(prisma.category, { notFoundMessage: "Category not found" });

router.use(requireAuth, requireRole("ADMIN"));

router.get("/", crud.list);
router.get("/:id", crud.getOne);
router.post("/", validateBody(categorySchema), crud.create);
router.put("/:id", validateBody(categorySchema.partial()), crud.update);

// Deleting a category cascades to its products (schema: onDelete: Cascade),
// so block it while products still exist instead of letting one click wipe
// out an entire category's catalog by accident.
router.delete(
  "/:id",
  asyncHandler(async (req, res, next) => {
    const productCount = await prisma.product.count({ where: { categoryId: Number(req.params.id) } });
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
