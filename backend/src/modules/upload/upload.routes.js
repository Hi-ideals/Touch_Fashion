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

// Bulk upload: multiple files in one request, field name "images" (up to 50).
// Each uploaded file is returned with its original filename so the admin UI
// can show which path corresponds to which source file, then assign each one
// to a product individually via the existing product update/image endpoints.
router.post("/bulk", upload.array("images", 50), (req, res, next) => {
  if (!req.files || req.files.length === 0) {
    return next(new ApiError(422, "No image files uploaded (field name: images)"));
  }
  const files = req.files.map((file) => ({
    path: publicPathFor(file.filename),
    filename: file.filename,
    originalName: file.originalname,
  }));
  res.status(201).json({ count: files.length, files });
});

module.exports = router;
