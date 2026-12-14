import { useState } from "react";
import { NavLink, Outlet, Link } from "react-router-dom";
import { Menu, X, LogOut, ExternalLink } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { navItems } from "./navItems";

const ROLE_LABEL = { SUPER_ADMIN: "Admin", ADMIN: "Admin", EDITOR: "Editor" };

function SidebarContent({ onNavigate, onClose }) {
  const { admin, hasRole, logout } = useAuth();

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div>
          <Link to="/" className="text-lg font-extrabold text-white">
            Touch Fashion
          </Link>
          <p className="text-xs text-gray-400">Admin Panel</p>
        </div>
        {onClose && (
          <button onClick={onClose} className="rounded-md p-1 text-gray-300 hover:text-white lg:hidden">
            <X size={20} />
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems
          .filter((item) => item.roles === null || hasRole(...item.roles))
          .map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onNavigate}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive ? "bg-brand-700 text-white" : "text-gray-300 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
      </nav>

      <div className="border-t border-white/10 p-4">
        <p className="truncate text-sm font-semibold text-white">{admin?.name}</p>
        <p className="text-xs text-gray-400">{ROLE_LABEL[admin?.role] || admin?.role}</p>
        <button
          onClick={logout}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-md bg-white/10 px-3 py-2 text-sm font-medium text-gray-200 hover:bg-white/20"
        >
          <LogOut size={16} /> Log out
        </button>
      </div>
    </div>
  );
}

export default function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 bg-brand-900 lg:block">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-64 bg-brand-900">
            <SidebarContent onNavigate={() => setMobileOpen(false)} onClose={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3 lg:px-6">
          <button className="rounded-md p-2 text-gray-600 lg:hidden" onClick={() => setMobileOpen(true)}>
            <Menu size={22} />
          </button>
          <span className="text-sm font-medium text-gray-500 lg:hidden">Admin Panel</span>
          <Link
            to="/"
            target="_blank"
            className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-brand-700"
          >
            View site <ExternalLink size={14} />
          </Link>
        </header>

        <main className="flex-1 p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
