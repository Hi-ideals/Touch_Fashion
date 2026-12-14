const express = require("express");
const router = express.Router();
const prisma = require("../../shared/lib/prisma");
const { buildCrud } = require("../../shared/utils/crudFactory");
const { requireAuth, requireRole } = require("../../shared/middleware/auth");
const { validateBody } = require("../../shared/middleware/validate");
const { testimonialSchema } = require("./testimonials.schema");

const crud = buildCrud(prisma.testimonial, { notFoundMessage: "Testimonial not found" });

router.use(requireAuth, requireRole("ADMIN"));

router.get("/", crud.list);
router.get("/:id", crud.getOne);
router.post("/", validateBody(testimonialSchema), crud.create);
router.put("/:id", validateBody(testimonialSchema.partial()), crud.update);
router.delete("/:id", crud.remove);

module.exports = router;
