const { z } = require("zod");

const settingsSchema = z.object({
  siteName: z.string().trim().min(1),
  tagline: z.string().trim().optional().nullable(),
  siteUrl: z.string().trim().optional().nullable(),
  logoUrl: z.string().trim().optional().nullable(),
  phonePrimary: z.string().trim().optional().nullable(),
  phoneSecondary: z.string().trim().optional().nullable(),
  // May be left blank; if filled in it must be a real address.
  email: z.union([z.string().trim().length(0), z.string().trim().email()]).optional().nullable(),
  addressLine1: z.string().trim().optional().nullable(),
  addressLine2: z.string().trim().optional().nullable(),
  city: z.string().trim().optional().nullable(),
  state: z.string().trim().optional().nullable(),
  postalCode: z.string().trim().optional().nullable(),
  country: z.string().trim().optional().nullable(),
  whatsappNumber: z.string().trim().optional().nullable(),
  facebookUrl: z.string().trim().optional().nullable(),
  instagramUrl: z.string().trim().optional().nullable(),
  twitterUrl: z.string().trim().optional().nullable(),
  youtubeUrl: z.string().trim().optional().nullable(),
  linkedinUrl: z.string().trim().optional().nullable(),
  isoCertification: z.string().trim().optional().nullable(),
  yearsExperience: z.string().trim().optional().nullable(),
  establishedYear: z.string().trim().optional().nullable(),
  geoLat: z.string().trim().optional().nullable(),
  geoLon: z.string().trim().optional().nullable(),
  openingHours: z.string().trim().optional().nullable(),
  rating: z.string().trim().optional().nullable(),
  reviewCount: z.string().trim().optional().nullable(),
  footerCtaTitle: z.string().trim().optional().nullable(),
  footerCtaSubtitle: z.string().trim().optional().nullable(),
  footerTagline: z.string().trim().optional().nullable(),
});

module.exports = { settingsSchema };
