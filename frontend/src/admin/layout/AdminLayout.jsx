import { useEffect, useRef, useState } from "react";
import { NavLink, Outlet, Link } from "react-router-dom";
import { Menu, X, LogOut, ExternalLink, ChevronDown } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useSettings } from "../../hooks/usePublicData";
import { imageUrl } from "../../api/client";
import { navItems } from "./navItems";

const ROLE_LABEL = { SUPER_ADMIN: "Admin", ADMIN: "Admin", EDITOR: "Editor" };

function SidebarContent({ onNavigate, onClose }) {
  const { hasRole } = useAuth();
  const { data: settings } = useSettings();

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-gradient-to-b from-[#1e2d52] via-[#16223f] to-[#0d1730]">
      {/* Two restrained accent glows for depth, not a colored background wash */}
      <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-brand-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-accent-400/10 blur-3xl" />

      <div className="relative flex items-center justify-between border-b border-white/10 px-5 py-6">
        <Link to="/" className="flex items-center gap-3">
          {settings?.logoUrl ? (
            <img
              src={imageUrl(settings.logoUrl)}
              alt={settings.siteName}
              className="h-9 w-auto brightness-0 invert"
            />
          ) : (
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-base font-extrabold text-white shadow-lg shadow-brand-900/50">
              TO
            </span>
          )}
        </Link>
        {onClose && (
          <button onClick={onClose} className="rounded-md p-1 text-gray-400 hover:text-white lg:hidden">
            <X size={20} />
          </button>
        )}
      </div>

      <nav className="scrollbar-hide relative flex-1 space-y-1.5 overflow-y-auto px-3 py-6">
        {navItems
          .filter((item) => item.roles === null || hasRole(...item.roles))
          .map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onNavigate}
              className={({ isActive }) =>
                `group relative flex items-center gap-3 overflow-hidden rounded-xl border-2 px-3.5 py-3 text-[15px] font-semibold tracking-tight transition-all ${
                  isActive
                    ? "border-white bg-brand-600/85 text-white shadow-md shadow-black/20"
                    : "border-white/10 bg-white/[0.04] text-slate-200 hover:border-white/20 hover:bg-white/[0.09] hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon size={19} strokeWidth={2.2} className={isActive ? "text-white" : "text-slate-300 group-hover:text-white"} />
                  {item.label}
                </>
              )}
            </NavLink>
          ))}
      </nav>
    </div>
  );
}

function ProfileMenu() {
  const { admin, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const initial = (admin?.name || "A").trim().charAt(0).toUpperCase();

  useEffect(() => {
    const onClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-gray-100"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-bold text-white shadow-sm">
          {initial}
        </span>
        <span className="hidden text-left sm:block">
          <span className="block text-sm font-bold leading-tight text-gray-900">{admin?.name}</span>
          <span className="block text-xs font-medium text-gray-500">{ROLE_LABEL[admin?.role] || admin?.role}</span>
        </span>
        <ChevronDown size={16} className={`text-gray-400 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-20 mt-2 w-48 overflow-hidden rounded-xl border border-gray-100 bg-white py-1.5 shadow-xl">
          <div className="border-b border-gray-100 px-3.5 py-2.5 sm:hidden">
            <p className="truncate text-sm font-bold text-gray-900">{admin?.name}</p>
            <p className="text-xs font-medium text-gray-500">{ROLE_LABEL[admin?.role] || admin?.role}</p>
          </div>
          <button
            onClick={logout}
            className="flex w-full items-center gap-2 px-3.5 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-brand-50 hover:text-brand-700"
          >
            <LogOut size={16} /> Log out
          </button>
        </div>
      )}
    </div>
  );
}

export default function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-gradient-to-br from-gray-50 via-white to-brand-50/40">
      {/* Desktop sidebar - pinned to the viewport, independent of main content scroll */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-64 shadow-2xl">
            <SidebarContent onNavigate={() => setMobileOpen(false)} onClose={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="relative z-30 flex items-center justify-between border-b border-gray-100 bg-gradient-to-r from-white via-brand-50/30 to-accent-50/30 px-4 py-3 shadow-sm backdrop-blur lg:px-6">
          <button className="rounded-md p-2 text-gray-600 hover:bg-gray-100 lg:hidden" onClick={() => setMobileOpen(true)}>
            <Menu size={22} />
          </button>
          <span className="text-base font-extrabold uppercase tracking-wide text-brand-800">Admin Panel</span>
          <div className="ml-auto flex items-center gap-3">
            <Link
              to="/"
              target="_blank"
              className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3.5 py-2 text-sm font-semibold text-gray-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-accent-300 hover:text-accent-700 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 focus-visible:ring-offset-2"
            >
              View site <ExternalLink size={14} />
            </Link>
            <ProfileMenu />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
