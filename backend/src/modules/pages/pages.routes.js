const express = require("express");
const router = express.Router();
const { getPageByKey } = require("./pages.controller");

router.get("/:key", getPageByKey);

module.exports = router;
