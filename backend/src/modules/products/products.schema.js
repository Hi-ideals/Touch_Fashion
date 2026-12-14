const { z } = require("zod");

const productSchema = z.object({
  categoryId: z.coerce.number().int(),
  name: z.string().trim().min(1),
  slug: z.string().trim().min(1).regex(/^[a-z0-9-]+$/),
  img: z.string().trim().min(1),
  description: z.string().trim().max(2000).optional().nullable(),
  minOrderQty: z.string().trim().max(80).optional().nullable(),
  deliveryDays: z.string().trim().max(80).optional().nullable(),
  sortOrder: z.coerce.number().int().optional(),
  isActive: z.coerce.boolean().optional(),
});

module.exports = { productSchema };
