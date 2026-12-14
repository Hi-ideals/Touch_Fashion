import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Phone, Mail, MessageCircle, ChevronDown } from "lucide-react";
import Container from "../ui/Container";
import { useSettings, useCategories } from "../../hooks/usePublicData";
import { whatsappUrl } from "../../lib/whatsapp";
import { imageUrl } from "../../api/client";

const navLinkClass = ({ isActive }) =>
  `text-sm font-medium transition-colors ${
    isActive ? "text-brand-700" : "text-gray-700 hover:text-brand-700"
  }`;

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const { data: settings } = useSettings();
  const { data: categories } = useCategories();
  const waUrl = whatsappUrl(settings);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top info bar */}
      <div className="hidden bg-brand-900 text-white sm:block">
        <Container className="flex items-center justify-between py-1.5 text-xs">
          <div className="flex items-center gap-4">
            {settings?.phonePrimary && (
              <a href={`tel:${settings.phonePrimary}`} className="flex items-center gap-1 hover:text-accent-300">
                <Phone size={12} /> {settings.phonePrimary}
              </a>
            )}
            {settings?.email && (
              <a href={`mailto:${settings.email}`} className="flex items-center gap-1 hover:text-accent-300">
                <Mail size={12} /> {settings.email}
              </a>
            )}
          </div>
          {settings?.isoCertification && <span>{settings.isoCertification} Certified</span>}
        </Container>
      </div>

      {/* Main nav */}
      <Container className="flex items-center justify-between py-3">
        <Link to="/" className="flex items-center gap-2">
          {settings?.logoUrl ? (
            <img src={imageUrl(settings.logoUrl)} alt={settings.siteName} className="h-10 w-auto" />
          ) : (
            <span className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-700 text-sm font-extrabold text-white">
                {(settings?.siteName || "TF").slice(0, 2).toUpperCase()}
              </span>
              <span className="text-xl font-extrabold leading-tight text-brand-800">
                {settings?.siteName || "Touch Fashion"}
              </span>
            </span>
          )}
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          <NavLink to="/" className={navLinkClass} end>
            Home
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About Us
          </NavLink>

          <div
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-brand-700">
              Products <ChevronDown size={14} />
            </button>
            {productsOpen && (
              <div className="absolute left-0 top-full w-64 rounded-lg border border-gray-100 bg-white py-2 shadow-lg">
                {categories?.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/products/${cat.slug}`}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-brand-50 hover:text-brand-700"
                  >
                    {cat.displayName}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/blog" className={navLinkClass}>
            Blog
          </NavLink>
          <NavLink to="/faq" className={navLinkClass}>
            FAQ
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {waUrl && (
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 rounded-md bg-green-600 px-3 py-2 text-sm font-semibold text-white hover:bg-green-700"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
          )}
          <Link
            to="/contact"
            className="rounded-md bg-accent-600 px-4 py-2 text-sm font-semibold text-white hover:bg-accent-700"
          >
            Get a Quote
          </Link>
        </div>

        <button
          className="rounded-md p-2 text-gray-700 lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </Container>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-gray-100 bg-white lg:hidden">
          <Container className="flex flex-col gap-1 py-3">
            <NavLink to="/" end className={navLinkClass} onClick={() => setMobileOpen(false)}>
              <span className="block py-2">Home</span>
            </NavLink>
            <NavLink to="/about" className={navLinkClass} onClick={() => setMobileOpen(false)}>
              <span className="block py-2">About Us</span>
            </NavLink>

            <details className="py-2">
              <summary className="cursor-pointer text-sm font-medium text-gray-700">Products</summary>
              <div className="mt-2 flex flex-col gap-1 pl-3">
                {categories?.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/products/${cat.slug}`}
                    className="py-1.5 text-sm text-gray-600 hover:text-brand-700"
                    onClick={() => setMobileOpen(false)}
                  >
                    {cat.displayName}
                  </Link>
                ))}
              </div>
            </details>

            <NavLink to="/blog" className={navLinkClass} onClick={() => setMobileOpen(false)}>
              <span className="block py-2">Blog</span>
            </NavLink>
            <NavLink to="/faq" className={navLinkClass} onClick={() => setMobileOpen(false)}>
              <span className="block py-2">FAQ</span>
            </NavLink>
            <NavLink to="/contact" className={navLinkClass} onClick={() => setMobileOpen(false)}>
              <span className="block py-2">Contact</span>
            </NavLink>

            <div className="mt-2 flex flex-col gap-2">
              {waUrl && (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-md bg-green-600 px-3 py-2 text-sm font-semibold text-white"
                >
                  <MessageCircle size={16} /> WhatsApp
                </a>
              )}
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="rounded-md bg-accent-600 px-4 py-2 text-center text-sm font-semibold text-white"
              >
                Get a Quote
              </Link>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
