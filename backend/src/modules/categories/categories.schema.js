const { z } = require("zod");

const categorySchema = z.object({
  slug: z.string().trim().min(1).regex(/^[a-z0-9-]+$/, "slug must be lowercase, numbers and hyphens only"),
  name: z.string().trim().min(1),
  displayName: z.string().trim().min(1),
  tagline: z.string().trim().max(80).optional().nullable(),
  description: z.string().trim().max(1000).optional().nullable(),
  image: z.string().trim().optional().nullable(),
  // Empty or missing means a main category; otherwise the id of the main category above it.
  parentId: z.preprocess((v) => (v === "" || v === undefined ? null : v), z.coerce.number().int().positive().nullable()).optional(),
  sortOrder: z.coerce.number().int().optional(),
  isActive: z.coerce.boolean().optional(),
});

module.exports = { categorySchema };
