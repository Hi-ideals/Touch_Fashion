const express = require("express");
const router = express.Router();
const { listEnquiries, updateEnquiryStatus, deleteEnquiry } = require("./enquiries.admin.controller");
const { requireAuth, requireRole } = require("../../shared/middleware/auth");

router.use(requireAuth, requireRole("ADMIN"));

router.get("/", listEnquiries);
router.put("/:id/status", updateEnquiryStatus);
router.delete("/:id", deleteEnquiry);

module.exports = router;
