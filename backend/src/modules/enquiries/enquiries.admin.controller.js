const prisma = require("../../shared/lib/prisma");
const asyncHandler = require("../../shared/utils/asyncHandler");
const ApiError = require("../../shared/utils/ApiError");

exports.listEnquiries = asyncHandler(async (req, res) => {
  const enquiries = await prisma.enquiry.findMany({ orderBy: { createdAt: "desc" } });
  res.json(enquiries);
});

exports.updateEnquiryStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  if (!["NEW", "CONTACTED", "CLOSED"].includes(status)) {
    throw new ApiError(422, "Invalid status");
  }
  const enquiry = await prisma.enquiry.update({
    where: { id: Number(req.params.id) },
    data: { status },
  });
  res.json(enquiry);
});

exports.deleteEnquiry = asyncHandler(async (req, res) => {
  await prisma.enquiry.delete({ where: { id: Number(req.params.id) } }).catch(() => {
    throw new ApiError(404, "Enquiry not found");
  });
  res.status(204).send();
});
