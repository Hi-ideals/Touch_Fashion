const express = require("express");
const router = express.Router();
const ctrl = require("./settings.admin.controller");
const { requireAuth, requireRole } = require("../../shared/middleware/auth");
const { validateBody } = require("../../shared/middleware/validate");
const { settingsSchema } = require("./settings.schema");

router.use(requireAuth, requireRole("ADMIN"));

router.get("/", ctrl.get);
router.put("/", validateBody(settingsSchema.partial()), ctrl.update);

module.exports = router;
