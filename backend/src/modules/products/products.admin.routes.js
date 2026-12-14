const express = require("express");
const router = express.Router();
const ctrl = require("./products.admin.controller");
const { requireAuth, requireRole } = require("../../shared/middleware/auth");
const { validateBody } = require("../../shared/middleware/validate");
const { productSchema } = require("./products.schema");

router.use(requireAuth, requireRole("ADMIN", "EDITOR"));

router.get("/", ctrl.list);
router.get("/:id", ctrl.getOne);
router.post("/", validateBody(productSchema), ctrl.create);
router.put("/:id", validateBody(productSchema.partial()), ctrl.update);
router.delete("/:id", ctrl.remove);

router.post("/:id/images", ctrl.addImage);
router.delete("/:id/images/:imageId", ctrl.removeImage);

module.exports = router;
