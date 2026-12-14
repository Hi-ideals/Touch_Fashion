const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const prisma = require("../../shared/lib/prisma");
const asyncHandler = require("../../shared/utils/asyncHandler");
const ApiError = require("../../shared/utils/ApiError");
const { jwtSecret, jwtExpiresIn } = require("../../shared/config/env");

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const admin = await prisma.adminUser.findUnique({ where: { email } });
  // Same generic error whether the email doesn't exist or the password is
  // wrong, so the response can't be used to enumerate admin accounts.
  if (!admin || !admin.isActive) {
    throw new ApiError(401, "Invalid email or password");
  }

  const valid = await bcrypt.compare(password, admin.passwordHash);
  if (!valid) {
    throw new ApiError(401, "Invalid email or password");
  }

  const token = jwt.sign({ sub: admin.id, role: admin.role }, jwtSecret, {
    expiresIn: jwtExpiresIn,
  });

  await prisma.adminUser.update({ where: { id: admin.id }, data: { lastLoginAt: new Date() } });

  res.json({
    token,
    admin: { id: admin.id, name: admin.name, email: admin.email, role: admin.role },
  });
});

exports.me = asyncHandler(async (req, res) => {
  res.json(req.admin);
});
