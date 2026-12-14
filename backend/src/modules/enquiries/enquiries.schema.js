const { z } = require("zod");

const createEnquirySchema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(120),
  company: z.string().trim().max(160).optional().or(z.literal("")),
  email: z.string().trim().email("Invalid email address"),
  mobile: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s()]{7,20}$/, "Invalid mobile number"),
  category: z.string().trim().max(80).optional().or(z.literal("")),
  quantity: z.string().trim().max(80).optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
});

module.exports = { createEnquirySchema };
