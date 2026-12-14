const express = require("express");
const router = express.Router();
const { requireAuth, requireRole } = require("../../shared/middleware/auth");
const { upload, publicPathFor } = require("../../shared/middleware/upload");
const ApiError = require("../../shared/utils/ApiError");

router.use(requireAuth, requireRole("ADMIN", "EDITOR"));

router.post("/", upload.single("image"), (req, res, next) => {
  if (!req.file) return next(new ApiError(422, "No image file uploaded (field name: image)"));
  res.status(201).json({ path: publicPathFor(req.file.filename), filename: req.file.filename });
});

module.exports = router;
