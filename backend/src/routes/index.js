const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({ name: "Touch Fashion API", status: "ok" });
});

// Each line mounts one feature module's PUBLIC router.
// See src/modules/<name>/ for that feature's routes + controller + schema.
router.use("/settings", require("../modules/settings/settings.routes"));
router.use("/categories", require("../modules/categories/categories.routes"));
router.use("/products", require("../modules/products/products.routes"));
router.use("/hero-slides", require("../modules/heroSlides/heroSlides.routes"));
router.use("/testimonials", require("../modules/testimonials/testimonials.routes"));
router.use("/clients", require("../modules/clients/clients.routes"));
router.use("/gallery", require("../modules/gallery/gallery.routes"));
router.use("/pages", require("../modules/pages/pages.routes"));
router.use("/faqs", require("../modules/faqs/faqs.routes"));
router.use("/blog", require("../modules/blog/blog.routes"));
router.use("/enquiries", require("../modules/enquiries/enquiries.routes"));

router.use("/admin", require("./admin"));

module.exports = router;
