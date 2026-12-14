const express = require("express");
const router = express.Router();
const { listCategories, getCategoryBySlug } = require("./categories.controller");

router.get("/", listCategories);
router.get("/:slug", getCategoryBySlug);

module.exports = router;
