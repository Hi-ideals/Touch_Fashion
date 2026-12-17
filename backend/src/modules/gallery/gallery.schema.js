const { z } = require("zod");

// watch, youtu.be, Shorts, live and embed links with an 11-character video id.
const YOUTUBE =
  /^(https?:\/\/)?((www|m)\.)?(youtube(-nocookie)?\.com\/(watch\?(.*&)?v=|shorts\/|live\/|embed\/)|youtu\.be\/)[\w-]{11}(?![\w-])/i;

const fields = z.object({
  type: z.enum(["PHOTO", "VIDEO"]),
  image: z.string().trim().nullish(),
  videoUrl: z
    .string()
    .trim()
    .nullish()
    .refine((v) => !v || YOUTUBE.test(v), "Not a YouTube video link"),
  title: z.string().trim().max(160).nullish(),
  sortOrder: z.coerce.number().int().optional(),
  isActive: z.boolean().optional(),
});

const createGallerySchema = fields.refine(
  (item) => (item.type === "PHOTO" ? item.image : item.videoUrl),
  "A photo needs an image and a video needs a YouTube link"
);

module.exports = { createGallerySchema, updateGallerySchema: fields.partial() };
