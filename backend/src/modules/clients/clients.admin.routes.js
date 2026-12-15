const express = require("express");
const router = express.Router();
const prisma = require("../../shared/lib/prisma");
const { buildCrud } = require("../../shared/utils/crudFactory");
const { requireAuth, requireRole } = require("../../shared/middleware/auth");
const { validateBody } = require("../../shared/middleware/validate");
const { clientSchema } = require("./clients.schema");

const crud = buildCrud(prisma.client, { notFoundMessage: "Client not found" });

router.use(requireAuth, requireRole("ADMIN"));

router.get("/", crud.list);
router.get("/:id", crud.getOne);
router.post("/", validateBody(clientSchema), crud.create);
router.put("/:id", validateBody(clientSchema.partial()), crud.update);
router.delete("/:id", crud.remove);

module.exports = router;
