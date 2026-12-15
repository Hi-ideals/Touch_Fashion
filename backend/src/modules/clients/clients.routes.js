const express = require("express");
const router = express.Router();
const { listClients } = require("./clients.controller");

router.get("/", listClients);

module.exports = router;
