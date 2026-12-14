const express = require("express");
const router = express.Router();
const { listProductsByCategory, getProductBySlug } = require("./products.controller");

router.get("/:categorySlug", listProductsByCategory);
router.get("/:categorySlug/:productSlug", getProductBySlug);

module.exports = router;
