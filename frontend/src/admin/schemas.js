import { z } from "zod";

// Empty optional columns come back from the database as null, so edit forms
// must accept null as well as a missing value.
const optionalText = z.string().trim().nullish();

export const categoryFormSchema = z.object({
  slug: z.string().trim().min(1, "Required").regex(/^[a-z0-9-]+$/, "Lowercase letters, numbers and hyphens only"),
  name: z.string().trim().min(1, "Required"),
  displayName: z.string().trim().min(1, "Required"),
  tagline: optionalText,
  description: optionalText,
  image: optionalText,
  parentId: z.number().int().nullable().optional(),
  sortOrder: z.coerce.number().int().optional(),
  isActive: z.boolean().optional(),
});

export const heroSlideFormSchema = z.object({
  title: z.string().trim().min(1, "Required"),
  subtitle: optionalText,
  image: z.string().trim().min(1, "Image is required"),
  ctaText: optionalText,
  ctaHref: optionalText,
  badge: optionalText,
  sortOrder: z.coerce.number().int().optional(),
  isActive: z.boolean().optional(),
});

export const testimonialFormSchema = z.object({
  name: z.string().trim().min(1, "Required"),
  role: optionalText,
  company: optionalText,
  quote: z.string().trim().min(1, "Required"),
  image: optionalText,
  rating: z.coerce.number().int().min(1).max(5).optional(),
  sortOrder: z.coerce.number().int().optional(),
  isActive: z.boolean().optional(),
});

export const faqFormSchema = z.object({
  question: z.string().trim().min(1, "Required"),
  answer: z.string().trim().min(1, "Required"),
  category: optionalText,
  sortOrder: z.coerce.number().int().optional(),
  isActive: z.boolean().optional(),
});

export const blogFormSchema = z.object({
  title: z.string().trim().min(1, "Required"),
  slug: z.string().trim().min(1, "Required").regex(/^[a-z0-9-]+$/, "Lowercase letters, numbers and hyphens only"),
  excerpt: optionalText,
  content: z.string().trim().min(1, "Required"),
  coverImage: optionalText,
  author: optionalText,
  isPublished: z.boolean().optional(),
});

export const productFormSchema = z.object({
  categoryId: z.coerce.number().int({ message: "Select a category" }),
  name: z.string().trim().min(1, "Required"),
  slug: z.string().trim().min(1, "Required").regex(/^[a-z0-9-]+$/, "Lowercase letters, numbers and hyphens only"),
  img: z.string().trim().min(1, "Image is required"),
  description: optionalText,
  minOrderQty: optionalText,
  deliveryDays: optionalText,
  sortOrder: z.coerce.number().int().optional(),
  isActive: z.boolean().optional(),
});

export const clientFormSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  logo: z.string().min(1, "Logo is required"),
  sortOrder: z.coerce.number().int().optional(),
  isActive: z.coerce.boolean().optional(),
});
