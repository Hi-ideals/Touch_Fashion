const express = require("express");
const router = express.Router();
const ctrl = require("./users.controller");
const { requireAuth, requireRole } = require("../../shared/middleware/auth");
const { validateBody } = require("../../shared/middleware/validate");
const { createAdminUserSchema, updateAdminUserSchema } = require("./users.schema");

// User management is SUPER_ADMIN only - ADMIN/EDITOR cannot create or edit admin accounts.
router.use(requireAuth, requireRole("SUPER_ADMIN"));

router.get("/", ctrl.list);
router.post("/", validateBody(createAdminUserSchema), ctrl.create);
router.put("/:id", validateBody(updateAdminUserSchema), ctrl.update);

module.exports = router;
