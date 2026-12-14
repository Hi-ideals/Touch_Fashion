const { nodeEnv } = require("../config/env");

function notFound(req, res, next) {
  res.status(404).json({ error: "Not Found", path: req.originalUrl });
}

function errorHandler(err, req, res, next) {
  if (err.name === "MulterError" || err.message === "Unsupported file type") {
    return res.status(400).json({ error: err.message });
  }

  const statusCode = err.statusCode || 500;
  const payload = {
    error: err.message || "Internal Server Error",
  };
  if (err.details) payload.details = err.details;
  if (nodeEnv !== "production" && statusCode === 500) {
    payload.stack = err.stack;
  }
  if (statusCode === 500) {
    console.error(err);
  }
  res.status(statusCode).json(payload);
}

module.exports = { notFound, errorHandler };
