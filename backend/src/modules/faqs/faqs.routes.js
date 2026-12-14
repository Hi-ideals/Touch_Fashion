const express = require("express");
const router = express.Router();
const { listFaqs } = require("./faqs.controller");

router.get("/", listFaqs);

module.exports = router;
