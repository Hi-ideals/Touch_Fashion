import { useQuery } from "@tanstack/react-query";
import {
  Shirt,
  Tags,
  Inbox,
  Newspaper,
  HelpCircle,
  GalleryHorizontal,
  MessageSquareQuote,
  Plus,
  UploadCloud,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  productsApi,
  categoriesApi,
  enquiriesApi,
  blogApi,
  faqsApi,
  heroSlidesApi,
  testimonialsApi,
} from "../../api/admin";

function StatCard({ icon: Icon, label, value, to, gradient }) {
  return (
    <Link
      to={to}
      className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg"
    >
      <div className={`absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${gradient} opacity-10`} />
      <div className={`relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-white shadow-md`}>
        <Icon size={20} />
      </div>
      <p className="relative mt-4 text-3xl font-extrabold text-gray-900">{value ?? "–"}</p>
      <p className="relative text-sm text-gray-500">{label}</p>
    </Link>
  );
}

function QuickAction({ icon: Icon, label, to, gradient }) {
  return (
    <Link
      to={to}
      className="group flex items-center justify-between rounded-xl border border-gray-100 bg-white px-4 py-3.5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
    >
      <span className="flex items-center gap-3">
        <span className={`flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br ${gradient} text-white`}>
          <Icon size={16} />
        </span>
        <span className="text-sm font-semibold text-gray-700">{label}</span>
      </span>
      <ArrowRight size={16} className="text-gray-300 transition-transform group-hover:translate-x-1 group-hover:text-gray-500" />
    </Link>
  );
}

export default function Dashboard() {
  const { admin, hasRole } = useAuth();
  const isAdmin = hasRole("ADMIN");

  const { data: products } = useQuery({ queryKey: ["admin", "products"], queryFn: () => productsApi.list() });
  const { data: categories } = useQuery({ queryKey: ["admin", "categories"], queryFn: categoriesApi.list, enabled: isAdmin });
  const { data: blogPosts } = useQuery({ queryKey: ["admin", "blog"], queryFn: blogApi.list });
  const { data: faqs } = useQuery({ queryKey: ["admin", "faqs"], queryFn: faqsApi.list });
  const { data: heroSlides } = useQuery({ queryKey: ["admin", "hero-slides"], queryFn: heroSlidesApi.list, enabled: isAdmin });
  const { data: testimonials } = useQuery({ queryKey: ["admin", "testimonials"], queryFn: testimonialsApi.list, enabled: isAdmin });
  const { data: enquiries } = useQuery({ queryKey: ["admin", "enquiries"], queryFn: enquiriesApi.list, enabled: isAdmin });

  const newEnquiries = enquiries?.filter((e) => e.status === "NEW").length;

  // Red (brand) stays the dominant color throughout, navy (accent) only as a
  // secondary tone - matching the business card's palette, not an unrelated
  // rainbow of colors per card.
  const stats = [
    { icon: Shirt, label: "Products", value: products?.length, to: "/admin/products", gradient: "from-brand-500 to-brand-700" },
    { icon: Tags, label: "Categories", value: categories?.length, to: "/admin/categories", gradient: "from-accent-500 to-accent-700", adminOnly: true },
    { icon: Newspaper, label: "Blog Posts", value: blogPosts?.length, to: "/admin/blog", gradient: "from-brand-400 to-brand-600" },
    { icon: HelpCircle, label: "FAQs", value: faqs?.length, to: "/admin/faqs", gradient: "from-accent-400 to-accent-600" },
    { icon: GalleryHorizontal, label: "Hero Slides", value: heroSlides?.length, to: "/admin/hero-slides", gradient: "from-brand-600 to-brand-800", adminOnly: true },
    { icon: MessageSquareQuote, label: "Testimonials", value: testimonials?.length, to: "/admin/testimonials", gradient: "from-accent-500 to-brand-600", adminOnly: true },
    { icon: Inbox, label: "New Enquiries", value: newEnquiries, to: "/admin/enquiries", gradient: "from-brand-700 to-brand-900", adminOnly: true },
  ].filter((s) => !s.adminOnly || isAdmin);

  return (
    <div>
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-700 via-brand-700 to-accent-700 p-6 text-white shadow-lg sm:p-8">
        <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute -bottom-16 right-24 h-40 w-40 rounded-full bg-black/10" />
        <h1 className="relative text-xl font-extrabold sm:text-2xl">Welcome back, {admin?.name}</h1>
        <p className="relative mt-1.5 text-sm text-white/80">
          Here's a quick overview of the site content and some shortcuts to get moving.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      <h2 className="mb-3 mt-8 text-sm font-bold uppercase tracking-wide text-gray-400">Quick Actions</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <QuickAction icon={Plus} label="Add a Product" to="/admin/products" gradient="from-brand-500 to-brand-700" />
        <QuickAction icon={UploadCloud} label="Bulk Import Products" to="/admin/products" gradient="from-accent-500 to-accent-700" />
        <QuickAction icon={Newspaper} label="Write a Blog Post" to="/admin/blog" gradient="from-brand-400 to-brand-600" />
        {isAdmin && <QuickAction icon={Inbox} label="Review Enquiries" to="/admin/enquiries" gradient="from-brand-700 to-brand-900" />}
      </div>
    </div>
  );
}
