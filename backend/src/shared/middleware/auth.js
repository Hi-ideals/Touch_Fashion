const jwt = require("jsonwebtoken");
const { jwtSecret } = require("../config/env");
const ApiError = require("../utils/ApiError");
const prisma = require("../lib/prisma");

/**
 * Verifies the JWT sent in the Authorization header and attaches the
 * current admin user (minus passwordHash) to req.admin.
 */
async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || "";
    const [scheme, token] = header.split(" ");
    if (scheme !== "Bearer" || !token) {
      throw new ApiError(401, "Missing or invalid Authorization header");
    }

    let payload;
    try {
      payload = jwt.verify(token, jwtSecret);
    } catch {
      throw new ApiError(401, "Invalid or expired token");
    }

    const admin = await prisma.adminUser.findUnique({ where: { id: payload.sub } });
    if (!admin || !admin.isActive) {
      throw new ApiError(401, "Account not found or disabled");
    }

    req.admin = { id: admin.id, name: admin.name, email: admin.email, role: admin.role };
    next();
  } catch (err) {
    next(err);
  }
}

/**
 * Role-based access control.
 * Usage: requireRole("SUPER_ADMIN", "ADMIN")
 * SUPER_ADMIN implicitly passes every check regardless of the list given.
 */
function requireRole(...allowedRoles) {
  return function (req, res, next) {
    if (!req.admin) {
      return next(new ApiError(401, "Not authenticated"));
    }
    if (req.admin.role === "SUPER_ADMIN" || allowedRoles.includes(req.admin.role)) {
      return next();
    }
    return next(new ApiError(403, "You do not have permission to perform this action"));
  };
}

module.exports = { requireAuth, requireRole };
