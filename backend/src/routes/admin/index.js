const express = require("express");
const router = express.Router();

// Login/me (public within /api/admin, protected within the module itself)
router.use("/", require("../../modules/auth/auth.routes"));

// Each line mounts one feature module's ADMIN router, which applies its own
// requireAuth/requireRole. See src/modules/<name>/ for that feature.
router.use("/categories", require("../../modules/categories/categories.admin.routes"));
router.use("/products", require("../../modules/products/products.admin.routes"));
router.use("/hero-slides", require("../../modules/heroSlides/heroSlides.admin.routes"));
router.use("/testimonials", require("../../modules/testimonials/testimonials.admin.routes"));
router.use("/clients", require("../../modules/clients/clients.admin.routes"));
router.use("/pages", require("../../modules/pages/pages.admin.routes"));
router.use("/faqs", require("../../modules/faqs/faqs.admin.routes"));
router.use("/blog", require("../../modules/blog/blog.admin.routes"));
router.use("/settings", require("../../modules/settings/settings.admin.routes"));
router.use("/enquiries", require("../../modules/enquiries/enquiries.admin.routes"));
router.use("/users", require("../../modules/users/users.routes"));
router.use("/upload", require("../../modules/upload/upload.routes"));

module.exports = router;
