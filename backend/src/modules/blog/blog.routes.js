const express = require("express");
const router = express.Router();
const { listPosts, getPostBySlug } = require("./blog.controller");

router.get("/", listPosts);
router.get("/:slug", getPostBySlug);

module.exports = router;
