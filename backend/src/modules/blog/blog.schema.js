const { z } = require("zod");

const blogPostSchema = z.object({
  title: z.string().trim().min(1),
  slug: z.string().trim().min(1).regex(/^[a-z0-9-]+$/),
  excerpt: z.string().trim().max(400).optional().nullable(),
  content: z.string().trim().min(1),
  coverImage: z.string().trim().optional().nullable(),
  author: z.string().trim().max(120).optional().nullable(),
  isPublished: z.coerce.boolean().optional(),
});

module.exports = { blogPostSchema };
