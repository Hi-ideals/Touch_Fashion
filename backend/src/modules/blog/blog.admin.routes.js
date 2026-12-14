const express = require("express");
const router = express.Router();
const prisma = require("../../shared/lib/prisma");
const { buildCrud } = require("../../shared/utils/crudFactory");
const { requireAuth, requireRole } = require("../../shared/middleware/auth");
const { validateBody } = require("../../shared/middleware/validate");
const { blogPostSchema } = require("./blog.schema");

const crud = buildCrud(prisma.blogPost, { orderBy: "publishedAt", notFoundMessage: "Blog post not found" });

router.use(requireAuth, requireRole("ADMIN", "EDITOR"));

router.get("/", crud.list);
router.get("/:id", crud.getOne);
router.post("/", validateBody(blogPostSchema), crud.create);
router.put("/:id", validateBody(blogPostSchema.partial()), crud.update);
router.delete("/:id", crud.remove);

module.exports = router;
