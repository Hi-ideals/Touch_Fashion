const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const compression = require("compression");
const cookieParser = require("cookie-parser");
const path = require("path");

const { corsOrigins, nodeEnv } = require("./shared/config/env");
const { notFound, errorHandler } = require("./shared/middleware/errorHandler");
const routes = require("./routes");

const app = express();

app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(
  cors({
    origin: corsOrigins,
    credentials: true,
  })
);
app.use(compression());
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan(nodeEnv === "production" ? "combined" : "dev"));

// All uploaded/static images (including admin uploads, saved under
// public/images/uploads) are served from this single static path.
app.use("/images", express.static(path.join(process.cwd(), "public", "images")));

app.get("/health", (req, res) => res.json({ status: "ok", time: new Date().toISOString() }));

app.use("/api", routes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
