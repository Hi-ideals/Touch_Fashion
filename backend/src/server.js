const app = require("./app");
const { port } = require("./shared/config/env");

const server = app.listen(port, () => {
  console.log(`Touch Fashion API listening on http://localhost:${port}`);
});

process.on("unhandledRejection", (err) => {
  console.error("Unhandled rejection:", err);
  server.close(() => process.exit(1));
});
