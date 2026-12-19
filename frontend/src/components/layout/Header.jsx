import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Phone, Mail, ChevronDown, ChevronRight } from "lucide-react";
import Container from "../ui/Container";
import { WhatsAppIcon } from "../ui/SocialIcons";
import { useSettings, useCategories } from "../../hooks/usePublicData";
import { whatsappUrl } from "../../lib/whatsapp";
import BrandLogo from "../ui/BrandLogo";

function NavItem({ to, children, end, onClick }) {
  return (
    <NavLink to={to} end={end} onClick={onClick} className="group relative py-2">
      {({ isActive }) => (
        <>
          <span
            className={`text-[15px] font-bold transition-colors ${
              isActive ? "text-brand-700" : "text-gray-700 group-hover:text-brand-700"
            }`}
          >
            {children}
          </span>
          <span
            className={`absolute -bottom-0.5 left-0 h-[3px] rounded-full bg-brand-600 transition-all duration-300 ${
              isActive ? "w-full" : "w-0 group-hover:w-full"
            }`}
          />
        </>
      )}
    </NavLink>
  );
}

const mobileNavLinkClass = ({ isActive }) =>
  `block py-2.5 text-base font-bold transition-colors ${
    isActive ? "text-brand-700" : "text-gray-700 hover:text-brand-700"
  }`;

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const { data: settings } = useSettings();
  const { data: categories } = useCategories();
  const waUrl = whatsappUrl(settings);

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-brand-600 bg-white shadow-md">
      {/* Top info bar */}
      <div className="hidden bg-gradient-to-r from-brand-800 via-brand-700 to-brand-800 text-white sm:block">
        <Container className="flex items-center justify-between py-2 text-xs">
          <div className="flex items-center gap-5">
            {settings?.phonePrimary && (
              <a href={`tel:${settings.phonePrimary}`} className="flex items-center gap-1.5 font-medium transition-colors hover:text-brand-100">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15">
                  <Phone size={11} />
                </span>
                {settings.phonePrimary}
              </a>
            )}
            {settings?.email && (
              <a href={`mailto:${settings.email}`} className="flex items-center gap-1.5 font-medium transition-colors hover:text-brand-100">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15">
                  <Mail size={11} />
                </span>
                {settings.email}
              </a>
            )}
          </div>
          {settings?.isoCertification && (
            <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wide">
              {settings.isoCertification} Certified
            </span>
          )}
        </Container>
      </div>

      {/* Main nav */}
      <Container className="flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-2">
          {settings?.logoUrl ? (
            <BrandLogo settings={settings} className="h-10 xl:h-12" />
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

        <nav className="hidden items-center gap-5 lg:flex xl:gap-8">
          <NavItem to="/" end>
            Home
          </NavItem>
          <NavItem to="/about">
            About Us
          </NavItem>

          <div
            className="group relative py-2"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button className="flex items-center gap-1.5 text-[15px] font-bold text-gray-700 transition-colors group-hover:text-brand-700">
              Products
              <ChevronDown size={16} className={`transition-transform duration-200 ${productsOpen ? "rotate-180" : ""}`} />
            </button>
            <span
              className={`absolute -bottom-0.5 left-0 h-[3px] rounded-full bg-brand-600 transition-all duration-300 ${
                productsOpen ? "w-full" : "w-0 group-hover:w-full"
              }`}
            />
            {productsOpen && (
              <div className="absolute left-0 top-full w-72 rounded-xl border border-gray-100 bg-white py-2 shadow-xl">
                {categories?.map((cat) => (
                  <div key={cat.id} className="group/item relative">
                    <Link
                      to={`/products/${cat.slug}`}
                      className="flex items-center justify-between gap-2 px-4 py-2.5 text-[15px] font-semibold text-gray-700 transition-colors hover:bg-brand-50 hover:text-brand-700 group-hover/item:bg-brand-50 group-hover/item:text-brand-700"
                    >
                      {cat.displayName}
                      {cat.children?.length > 0 && <ChevronRight size={15} className="shrink-0 text-gray-400" />}
                    </Link>
                    {cat.children?.length > 0 && (
                      <div className="invisible absolute left-full top-0 z-10 w-64 pl-1 opacity-0 transition-opacity group-focus-within/item:visible group-focus-within/item:opacity-100 group-hover/item:visible group-hover/item:opacity-100">
                        <div className="rounded-xl border border-gray-100 bg-white py-2 shadow-xl">
                          {cat.children.map((child) => (
                            <Link
                              key={child.id}
                              to={`/products/${child.slug}`}
                              className="block px-4 py-2.5 text-[15px] font-semibold text-gray-700 transition-colors hover:bg-brand-50 hover:text-brand-700"
                            >
                              {child.displayName}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <NavItem to="/gallery">
            Gallery
          </NavItem>
          <NavItem to="/blog">
            Blog
          </NavItem>
          <NavItem to="/faq">
            FAQ
          </NavItem>
          <NavItem to="/contact">
            Contact
          </NavItem>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {settings?.phonePrimary && (
            <a
              href={`tel:${settings.phonePrimary}`}
              className="flex items-center gap-1.5 rounded-full border-2 border-accent-700 px-4 py-2 text-sm font-bold text-accent-800 transition-colors hover:bg-accent-50"
            >
              <Phone size={16} /> Call Us
            </a>
          )}
          {waUrl && (
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 rounded-full bg-green-600 px-4 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-green-700 hover:shadow-lg"
            >
              <WhatsAppIcon width={16} height={16}/> WhatsApp
            </a>
          )}
        </div>

        <button
          className="rounded-md p-2 text-brand-700 lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </Container>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-gray-100 bg-white lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            <NavLink to="/" end className={mobileNavLinkClass} onClick={() => setMobileOpen(false)}>
              Home
            </NavLink>
            <NavLink to="/about" className={mobileNavLinkClass} onClick={() => setMobileOpen(false)}>
              About Us
            </NavLink>

            <details className="border-b border-gray-50 py-2.5">
              <summary className="cursor-pointer text-base font-bold text-gray-700">Products</summary>
              <div className="mt-2 flex flex-col gap-1 pl-3">
                {categories?.map((cat) => (
                  <div key={cat.id} className="flex flex-col">
                    <Link
                      to={`/products/${cat.slug}`}
                      className="py-2 text-sm font-semibold text-gray-600 hover:text-brand-700"
                      onClick={() => setMobileOpen(false)}
                    >
                      {cat.displayName}
                    </Link>
                    {cat.children?.length > 0 && (
                      <div className="mb-1 ml-2 flex flex-col border-l-2 border-gray-100 pl-3">
                        {cat.children.map((child) => (
                          <Link
                            key={child.id}
                            to={`/products/${child.slug}`}
                            className="py-1.5 text-[13px] font-medium text-gray-500 hover:text-brand-700"
                            onClick={() => setMobileOpen(false)}
                          >
                            {child.displayName}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </details>

            <NavLink to="/gallery" className={mobileNavLinkClass} onClick={() => setMobileOpen(false)}>
              Gallery
            </NavLink>
            <NavLink to="/blog" className={mobileNavLinkClass} onClick={() => setMobileOpen(false)}>
              Blog
            </NavLink>
            <NavLink to="/faq" className={mobileNavLinkClass} onClick={() => setMobileOpen(false)}>
              FAQ
            </NavLink>
            <NavLink to="/contact" className={mobileNavLinkClass} onClick={() => setMobileOpen(false)}>
              Contact
            </NavLink>

            <div className="mt-3 flex flex-col gap-2.5">
              {settings?.phonePrimary && (
                <a
                  href={`tel:${settings.phonePrimary}`}
                  className="flex items-center justify-center gap-1.5 rounded-full border-2 border-accent-700 px-4 py-3 text-sm font-bold text-accent-800"
                >
                  <Phone size={16} /> Call Us
                </a>
              )}
              {waUrl && (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-full bg-green-600 px-4 py-3 text-sm font-bold text-white shadow-md"
                >
                  <WhatsAppIcon width={16} height={16}/> WhatsApp
                </a>
              )}
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="rounded-full bg-gradient-to-r from-accent-600 to-accent-700 px-4 py-3 text-center text-sm font-bold text-white shadow-md"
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
