const { z } = require("zod");

const heroSlideSchema = z.object({
  title: z.string().trim().min(1),
  subtitle: z.string().trim().max(300).optional().nullable(),
  image: z.string().trim().min(1),
  ctaText: z.string().trim().max(80).optional().nullable(),
  ctaHref: z.string().trim().max(200).optional().nullable(),
  badge: z.string().trim().max(60).optional().nullable(),
  sortOrder: z.coerce.number().int().optional(),
  isActive: z.coerce.boolean().optional(),
});

module.exports = { heroSlideSchema };
