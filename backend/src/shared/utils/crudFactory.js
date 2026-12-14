const asyncHandler = require("./asyncHandler");
const ApiError = require("./ApiError");

/**
 * Builds standard list/get/create/update/remove handlers for a simple,
 * id-keyed Prisma model. Good for straightforward admin resources
 * (hero slides, testimonials, FAQs, blog posts, categories).
 *
 * @param {object} delegate  e.g. prisma.heroSlide
 * @param {object} [opts]
 * @param {string} [opts.orderBy]   field to sort list results by (default "sortOrder")
 * @param {string} [opts.notFoundMessage]
 */
function buildCrud(delegate, opts = {}) {
  const orderBy = opts.orderBy || "sortOrder";
  const notFoundMessage = opts.notFoundMessage || "Record not found";

  return {
    list: asyncHandler(async (req, res) => {
      const items = await delegate.findMany({ orderBy: { [orderBy]: "asc" } });
      res.json(items);
    }),

    getOne: asyncHandler(async (req, res) => {
      const item = await delegate.findUnique({ where: { id: Number(req.params.id) } });
      if (!item) throw new ApiError(404, notFoundMessage);
      res.json(item);
    }),

    create: asyncHandler(async (req, res) => {
      const item = await delegate.create({ data: req.body });
      res.status(201).json(item);
    }),

    update: asyncHandler(async (req, res) => {
      const item = await delegate
        .update({ where: { id: Number(req.params.id) }, data: req.body })
        .catch(() => null);
      if (!item) throw new ApiError(404, notFoundMessage);
      res.json(item);
    }),

    remove: asyncHandler(async (req, res) => {
      await delegate.delete({ where: { id: Number(req.params.id) } }).catch(() => {
        throw new ApiError(404, notFoundMessage);
      });
      res.status(204).send();
    }),
  };
}

module.exports = { buildCrud };
