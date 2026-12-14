import {
  LayoutDashboard,
  Shirt,
  Tags,
  GalleryHorizontal,
  MessageSquareQuote,
  Newspaper,
  HelpCircle,
  FileText,
  Settings,
  Inbox,
  Users,
  UploadCloud,
} from "lucide-react";

// roles: null = visible to any logged-in admin. Otherwise one of these roles
// (or SUPER_ADMIN, which always passes) is required - mirrors the backend's
// requireRole checks on the matching /api/admin/* routes.
export const navItems = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, roles: null, end: true },
  { to: "/admin/products", label: "Products", icon: Shirt, roles: ["ADMIN", "EDITOR"] },
  { to: "/admin/categories", label: "Categories", icon: Tags, roles: ["ADMIN"] },
  { to: "/admin/hero-slides", label: "Hero Slides", icon: GalleryHorizontal, roles: ["ADMIN"] },
  { to: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote, roles: ["ADMIN"] },
  { to: "/admin/blog", label: "Blog", icon: Newspaper, roles: ["ADMIN", "EDITOR"] },
  { to: "/admin/faqs", label: "FAQs", icon: HelpCircle, roles: ["ADMIN", "EDITOR"] },
  { to: "/admin/pages", label: "Page Content", icon: FileText, roles: ["ADMIN"] },
  { to: "/admin/enquiries", label: "Enquiries", icon: Inbox, roles: ["ADMIN"] },
  { to: "/admin/upload", label: "Bulk Upload", icon: UploadCloud, roles: ["ADMIN", "EDITOR"] },
  { to: "/admin/settings", label: "Settings", icon: Settings, roles: ["ADMIN"] },
  { to: "/admin/users", label: "Admin Users", icon: Users, roles: ["SUPER_ADMIN"] },
];
