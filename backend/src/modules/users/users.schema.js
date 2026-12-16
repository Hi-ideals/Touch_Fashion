const { z } = require("zod");

const createAdminUserSchema = z.object({
  name: z.string().trim().min(1),
  email: z.string().trim().email(),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

const updateAdminUserSchema = z.object({
  name: z.string().trim().min(1).optional(),
  isActive: z.coerce.boolean().optional(),
  password: z.string().min(8).optional(),
});

module.exports = { createAdminUserSchema, updateAdminUserSchema };
