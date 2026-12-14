const { z } = require("zod");

const pageContentSchema = z.object({
  title: z.string().trim().max(200).optional().nullable(),
  content: z.any(),
});

module.exports = { pageContentSchema };
