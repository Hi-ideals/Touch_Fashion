const rateLimit = require("express-rate-limit");

// Public enquiry form: generous enough for real visitors, tight enough to
// stop scripted spam/flooding of the leads table and the mail notification.
const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many enquiries submitted. Please try again later." },
});

// Admin login: slow down credential-guessing without locking out a real
// admin who mistypes their password a couple of times.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many login attempts. Please try again later." },
});

module.exports = { enquiryLimiter, loginLimiter };
