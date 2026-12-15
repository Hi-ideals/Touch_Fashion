const { z } = require("zod");

const clientSchema = z.object({
  name: z.string().trim().min(1).max(160),
  logo: z.string().trim().min(1),
  sortOrder: z.coerce.number().int().optional(),
  isActive: z.coerce.boolean().optional(),
});

module.exports = { clientSchema };
