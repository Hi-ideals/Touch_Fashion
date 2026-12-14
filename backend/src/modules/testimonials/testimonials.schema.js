const { z } = require("zod");

const testimonialSchema = z.object({
  name: z.string().trim().min(1),
  role: z.string().trim().max(120).optional().nullable(),
  company: z.string().trim().max(160).optional().nullable(),
  quote: z.string().trim().min(1).max(1000),
  image: z.string().trim().optional().nullable(),
  rating: z.coerce.number().int().min(1).max(5).optional(),
  sortOrder: z.coerce.number().int().optional(),
  isActive: z.coerce.boolean().optional(),
});

module.exports = { testimonialSchema };
