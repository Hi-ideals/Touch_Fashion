const express = require("express");
const router = express.Router();
const prisma = require("../../shared/lib/prisma");
const { buildCrud } = require("../../shared/utils/crudFactory");
const { requireAuth } = require("../../shared/middleware/auth");
const { validateBody } = require("../../shared/middleware/validate");
const { createGallerySchema, updateGallerySchema } = require("./gallery.schema");
const { listAll } = require("./gallery.controller");

const crud = buildCrud(prisma.galleryItem, { notFoundMessage: "Gallery item not found" });

router.use(requireAuth);

router.get("/", listAll);
router.get("/:id", crud.getOne);
router.post("/", validateBody(createGallerySchema), crud.create);
router.put("/:id", validateBody(updateGallerySchema), crud.update);
router.delete("/:id", crud.remove);

module.exports = router;
