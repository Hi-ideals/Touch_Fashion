const express = require("express");
const router = express.Router();
const { listTestimonials } = require("./testimonials.controller");

router.get("/", listTestimonials);

module.exports = router;
