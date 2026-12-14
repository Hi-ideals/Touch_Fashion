const multer = require("multer");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");
const { maxUploadMb } = require("../config/env");

const UPLOAD_SUBDIR = path.join("public", "images", "uploads");
const destDir = path.join(process.cwd(), UPLOAD_SUBDIR);
fs.mkdirSync(destDir, { recursive: true });

const ALLOWED_MIME = new Set(["image/jpeg", "image/png", "image/webp", "image/gif", "image/svg+xml"]);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, destDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const name = crypto.randomUUID() + ext;
    cb(null, name);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: maxUploadMb * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!ALLOWED_MIME.has(file.mimetype)) {
      return cb(new Error("Unsupported file type"));
    }
    cb(null, true);
  },
});

const SPREADSHEET_MIME = new Set([
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-excel",
]);

// For the bulk-import endpoint, which accepts one spreadsheet (field "file")
// alongside a batch of images (field "images") in the same request.
const bulkImportUpload = multer({
  storage,
  limits: { fileSize: maxUploadMb * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.fieldname === "file") {
      if (!SPREADSHEET_MIME.has(file.mimetype)) {
        return cb(new Error("The product sheet must be a .xlsx file"));
      }
      return cb(null, true);
    }
    if (!ALLOWED_MIME.has(file.mimetype)) {
      return cb(new Error("Unsupported image file type"));
    }
    cb(null, true);
  },
});

function publicPathFor(filename) {
  return `/images/uploads/${filename}`;
}

module.exports = { upload, bulkImportUpload, publicPathFor };
