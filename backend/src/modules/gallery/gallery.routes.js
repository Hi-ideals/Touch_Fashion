const express = require("express");
const router = express.Router();
const { listGallery } = require("./gallery.controller");

router.get("/", listGallery);

module.exports = router;
