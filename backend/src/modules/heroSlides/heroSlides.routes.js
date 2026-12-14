const express = require("express");
const router = express.Router();
const { listHeroSlides } = require("./heroSlides.controller");

router.get("/", listHeroSlides);

module.exports = router;
