const prisma = require("../../shared/lib/prisma");
const asyncHandler = require("../../shared/utils/asyncHandler");
const { sendMail } = require("../../shared/lib/mailer");
const { mail } = require("../../shared/config/env");

exports.createEnquiry = asyncHandler(async (req, res) => {
  const { name, company, email, mobile, category, quantity, message } = req.body;

  const enquiry = await prisma.enquiry.create({
    data: { name, company, email, mobile, category, quantity, message },
  });

  if (mail.to) {
    await sendMail({
      to: mail.to,
      subject: `New bulk quote enquiry from ${name}`,
      text: [
        `Name: ${name}`,
        `Company: ${company || "-"}`,
        `Email: ${email}`,
        `Mobile: ${mobile}`,
        `Category: ${category || "-"}`,
        `Quantity: ${quantity || "-"}`,
        `Message: ${message || "-"}`,
      ].join("\n"),
    });
  }

  res.status(201).json({ id: enquiry.id, status: enquiry.status, createdAt: enquiry.createdAt });
});
