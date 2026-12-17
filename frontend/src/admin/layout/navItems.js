import {
  LayoutDashboard,
  Shirt,
  Tags,
  GalleryHorizontal,
  MessageSquareQuote,
  Building2,
  Newspaper,
  HelpCircle,
  FileText,
  Settings,
  Inbox,
  Images,
} from "lucide-react";

export const navItems = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/products", label: "Products", icon: Shirt },
  { to: "/admin/categories", label: "Categories", icon: Tags },
  { to: "/admin/hero-slides", label: "Hero Slides", icon: GalleryHorizontal },
  { to: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { to: "/admin/gallery", label: "Gallery", icon: Images },
  { to: "/admin/clients", label: "Clients", icon: Building2 },
  { to: "/admin/blog", label: "Blog", icon: Newspaper },
  { to: "/admin/faqs", label: "FAQs", icon: HelpCircle },
  { to: "/admin/pages", label: "Page Content", icon: FileText },
  { to: "/admin/enquiries", label: "Enquiries", icon: Inbox },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];
