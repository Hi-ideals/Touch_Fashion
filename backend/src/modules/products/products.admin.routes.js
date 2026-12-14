const express = require("express");
const router = express.Router();
const ctrl = require("./products.admin.controller");
const bulkImportCtrl = require("./products.bulkImport.controller");
const { requireAuth, requireRole } = require("../../shared/middleware/auth");
const { validateBody } = require("../../shared/middleware/validate");
const { bulkImportUpload } = require("../../shared/middleware/upload");
const { productSchema } = require("./products.schema");

router.use(requireAuth, requireRole("ADMIN", "EDITOR"));

// Placed before the "/:id" routes below so "bulk-import" is never read as an id.
router.get("/bulk-import/template", bulkImportCtrl.downloadTemplate);
router.post(
  "/bulk-import",
  bulkImportUpload.fields([
    { name: "file", maxCount: 1 },
    { name: "images", maxCount: 100 },
  ]),
  bulkImportCtrl.bulkImport
);

router.get("/", ctrl.list);
router.get("/:id", ctrl.getOne);
router.post("/", validateBody(productSchema), ctrl.create);
router.put("/:id", validateBody(productSchema.partial()), ctrl.update);
router.delete("/:id", ctrl.remove);

router.post("/:id/images", ctrl.addImage);
router.delete("/:id/images/:imageId", ctrl.removeImage);

module.exports = router;
