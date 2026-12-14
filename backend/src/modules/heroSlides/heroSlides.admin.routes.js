const express = require("express");
const router = express.Router();
const prisma = require("../../shared/lib/prisma");
const { buildCrud } = require("../../shared/utils/crudFactory");
const { requireAuth, requireRole } = require("../../shared/middleware/auth");
const { validateBody } = require("../../shared/middleware/validate");
const { heroSlideSchema } = require("./heroSlides.schema");

const crud = buildCrud(prisma.heroSlide, { notFoundMessage: "Hero slide not found" });

router.use(requireAuth, requireRole("ADMIN"));

router.get("/", crud.list);
router.get("/:id", crud.getOne);
router.post("/", validateBody(heroSlideSchema), crud.create);
router.put("/:id", validateBody(heroSlideSchema.partial()), crud.update);
router.delete("/:id", crud.remove);

module.exports = router;
