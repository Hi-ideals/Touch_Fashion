const express = require("express");
const router = express.Router();
const { getSettings } = require("./settings.controller");

router.get("/", getSettings);

module.exports = router;
