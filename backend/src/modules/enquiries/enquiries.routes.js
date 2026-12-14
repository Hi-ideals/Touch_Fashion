const express = require("express");
const router = express.Router();
const { createEnquiry } = require("./enquiries.controller");
const { validateBody } = require("../../shared/middleware/validate");
const { createEnquirySchema } = require("./enquiries.schema");
const { enquiryLimiter } = require("../../shared/middleware/rateLimit");

router.post("/", enquiryLimiter, validateBody(createEnquirySchema), createEnquiry);

module.exports = router;
