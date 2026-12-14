import { useQuery } from "@tanstack/react-query";
import { Shirt, Tags, Inbox, Newspaper } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { productsApi, categoriesApi, enquiriesApi, blogApi } from "../../api/admin";

function StatCard({ icon: Icon, label, value, to }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
        <Icon size={20} />
      </div>
      <div>
        <p className="text-2xl font-bold text-gray-900">{value ?? "–"}</p>
        <p className="text-sm text-gray-500">{label}</p>
      </div>
    </Link>
  );
}

export default function Dashboard() {
  const { admin, hasRole } = useAuth();
  const canSeeEnquiries = hasRole("ADMIN");

  const { data: products } = useQuery({ queryKey: ["admin", "products"], queryFn: () => productsApi.list() });
  const { data: categories } = useQuery({ queryKey: ["admin", "categories"], queryFn: categoriesApi.list, enabled: hasRole("ADMIN") });
  const { data: blogPosts } = useQuery({ queryKey: ["admin", "blog"], queryFn: blogApi.list });
  const { data: enquiries } = useQuery({
    queryKey: ["admin", "enquiries"],
    queryFn: enquiriesApi.list,
    enabled: canSeeEnquiries,
  });

  const newEnquiries = enquiries?.filter((e) => e.status === "NEW").length;

  return (
    <div>
      <h1 className="text-xl font-bold text-gray-900">Welcome, {admin?.name}</h1>
      <p className="mt-1 text-sm text-gray-500">Here's a quick overview of the site content.</p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Shirt} label="Products" value={products?.length} to="/admin/products" />
        {hasRole("ADMIN") && (
          <StatCard icon={Tags} label="Categories" value={categories?.length} to="/admin/categories" />
        )}
        <StatCard icon={Newspaper} label="Blog Posts" value={blogPosts?.length} to="/admin/blog" />
        {canSeeEnquiries && (
          <StatCard icon={Inbox} label="New Enquiries" value={newEnquiries} to="/admin/enquiries" />
        )}
      </div>
    </div>
  );
}
