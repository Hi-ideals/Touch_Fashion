const express = require("express");
const router = express.Router();
const ctrl = require("./users.controller");
const { requireAuth } = require("../../shared/middleware/auth");
const { validateBody } = require("../../shared/middleware/validate");
const { createAdminUserSchema, updateAdminUserSchema } = require("./users.schema");

router.use(requireAuth);

router.get("/", ctrl.list);
router.post("/", validateBody(createAdminUserSchema), ctrl.create);
router.put("/:id", validateBody(updateAdminUserSchema), ctrl.update);

module.exports = router;
