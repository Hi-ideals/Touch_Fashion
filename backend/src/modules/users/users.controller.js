const bcrypt = require("bcryptjs");
const prisma = require("../../shared/lib/prisma");
const asyncHandler = require("../../shared/utils/asyncHandler");
const ApiError = require("../../shared/utils/ApiError");

const SAFE_FIELDS = { id: true, name: true, email: true, role: true, isActive: true, lastLoginAt: true, createdAt: true };

exports.list = asyncHandler(async (req, res) => {
  const users = await prisma.adminUser.findMany({ select: SAFE_FIELDS, orderBy: { createdAt: "asc" } });
  res.json(users);
});

exports.create = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;

  const existing = await prisma.adminUser.findUnique({ where: { email } });
  if (existing) throw new ApiError(409, "An admin with this email already exists");

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.adminUser.create({
    data: { name, email, passwordHash, role },
    select: SAFE_FIELDS,
  });
  res.status(201).json(user);
});

exports.update = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);
  const { name, role, isActive, password } = req.body;

  if (id === req.admin.id && (role || isActive === false)) {
    throw new ApiError(400, "You cannot change your own role or deactivate yourself");
  }

  const data = {};
  if (name !== undefined) data.name = name;
  if (role !== undefined) data.role = role;
  if (isActive !== undefined) data.isActive = isActive;
  if (password) data.passwordHash = await bcrypt.hash(password, 10);

  const user = await prisma.adminUser
    .update({ where: { id }, data, select: SAFE_FIELDS })
    .catch(() => null);
  if (!user) throw new ApiError(404, "Admin user not found");
  res.json(user);
});
