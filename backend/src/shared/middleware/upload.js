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

function publicPathFor(filename) {
  return `/images/uploads/${filename}`;
}

module.exports = { upload, publicPathFor };
