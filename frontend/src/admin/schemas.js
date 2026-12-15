import { z } from "zod";

export const categoryFormSchema = z.object({
  slug: z.string().trim().min(1, "Required").regex(/^[a-z0-9-]+$/, "Lowercase letters, numbers and hyphens only"),
  name: z.string().trim().min(1, "Required"),
  displayName: z.string().trim().min(1, "Required"),
  tagline: z.string().trim().optional(),
  description: z.string().trim().optional(),
  image: z.string().trim().optional(),
  sortOrder: z.coerce.number().int().optional(),
  isActive: z.boolean().optional(),
});

export const heroSlideFormSchema = z.object({
  title: z.string().trim().min(1, "Required"),
  subtitle: z.string().trim().optional(),
  image: z.string().trim().min(1, "Image is required"),
  ctaText: z.string().trim().optional(),
  ctaHref: z.string().trim().optional(),
  badge: z.string().trim().optional(),
  sortOrder: z.coerce.number().int().optional(),
  isActive: z.boolean().optional(),
});

export const testimonialFormSchema = z.object({
  name: z.string().trim().min(1, "Required"),
  role: z.string().trim().optional(),
  company: z.string().trim().optional(),
  quote: z.string().trim().min(1, "Required"),
  image: z.string().trim().optional(),
  rating: z.coerce.number().int().min(1).max(5).optional(),
  sortOrder: z.coerce.number().int().optional(),
  isActive: z.boolean().optional(),
});

export const faqFormSchema = z.object({
  question: z.string().trim().min(1, "Required"),
  answer: z.string().trim().min(1, "Required"),
  category: z.string().trim().optional(),
  sortOrder: z.coerce.number().int().optional(),
  isActive: z.boolean().optional(),
});

export const blogFormSchema = z.object({
  title: z.string().trim().min(1, "Required"),
  slug: z.string().trim().min(1, "Required").regex(/^[a-z0-9-]+$/, "Lowercase letters, numbers and hyphens only"),
  excerpt: z.string().trim().optional(),
  content: z.string().trim().min(1, "Required"),
  coverImage: z.string().trim().optional(),
  author: z.string().trim().optional(),
  isPublished: z.boolean().optional(),
});

export const productFormSchema = z.object({
  categoryId: z.coerce.number().int({ message: "Select a category" }),
  name: z.string().trim().min(1, "Required"),
  slug: z.string().trim().min(1, "Required").regex(/^[a-z0-9-]+$/, "Lowercase letters, numbers and hyphens only"),
  img: z.string().trim().min(1, "Image is required"),
  description: z.string().trim().optional(),
  minOrderQty: z.string().trim().optional(),
  deliveryDays: z.string().trim().optional(),
  sortOrder: z.coerce.number().int().optional(),
  isActive: z.boolean().optional(),
});

export const clientFormSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  logo: z.string().min(1, "Logo is required"),
  sortOrder: z.coerce.number().int().optional(),
  isActive: z.coerce.boolean().optional(),
});
