const express = require("express");
const router = express.Router();
const { listEnquiries, updateEnquiryStatus, deleteEnquiry } = require("./enquiries.admin.controller");
const { requireAuth } = require("../../shared/middleware/auth");

router.use(requireAuth);

router.get("/", listEnquiries);
router.put("/:id/status", updateEnquiryStatus);
router.delete("/:id", deleteEnquiry);

module.exports = router;
