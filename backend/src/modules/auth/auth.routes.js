const express = require("express");
const router = express.Router();
const { login, me } = require("./auth.controller");
const { validateBody } = require("../../shared/middleware/validate");
const { loginSchema } = require("./auth.schema");
const { requireAuth } = require("../../shared/middleware/auth");
const { loginLimiter } = require("../../shared/middleware/rateLimit");

router.post("/login", loginLimiter, validateBody(loginSchema), login);
router.get("/me", requireAuth, me);

module.exports = router;
