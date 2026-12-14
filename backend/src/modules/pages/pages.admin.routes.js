const express = require("express");
const router = express.Router();
const ctrl = require("./pages.admin.controller");
const { requireAuth, requireRole } = require("../../shared/middleware/auth");
const { validateBody } = require("../../shared/middleware/validate");
const { pageContentSchema } = require("./pages.schema");

router.use(requireAuth, requireRole("ADMIN"));

router.get("/", ctrl.list);
router.get("/:key", ctrl.getByKey);
router.put("/:key", validateBody(pageContentSchema), ctrl.upsert);
router.delete("/:key", ctrl.remove);

module.exports = router;
