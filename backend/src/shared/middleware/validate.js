const ApiError = require("../utils/ApiError");

/**
 * Validates req.body against a zod schema, replacing req.body with the
 * parsed (trimmed/coerced) result on success.
 */
function validateBody(schema) {
  return function (req, res, next) {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return next(new ApiError(422, "Validation failed", result.error.flatten()));
    }
    req.body = result.data;
    next();
  };
}

module.exports = { validateBody };
