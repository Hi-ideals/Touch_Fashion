import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import Container from "../ui/Container";
import { FacebookIcon, InstagramIcon, TwitterIcon, YoutubeIcon } from "../ui/SocialIcons";
import { useSettings, useCategories } from "../../hooks/usePublicData";

export default function Footer() {
  const { data: settings } = useSettings();
  const { data: categories } = useCategories();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-900 text-gray-300">
      {/* CTA banner */}
      <div className="bg-accent-600">
        <Container className="flex flex-col items-center justify-between gap-4 py-8 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-accent-100">
              {settings?.footerCtaSubtitle || "Ready to place a bulk order?"}
            </p>
            <h3 className="text-xl font-bold text-white sm:text-2xl">
              {settings?.footerCtaTitle || "Get a Quote in 24 Hours"}
            </h3>
          </div>
          <Link
            to="/contact"
            className="shrink-0 rounded-md bg-white px-6 py-3 text-sm font-semibold text-accent-700 hover:bg-gray-100"
          >
            Request a Quote
          </Link>
        </Container>
      </div>

      <Container className="grid grid-cols-1 gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h4 className="mb-3 text-lg font-bold text-white">{settings?.siteName || "Touch Fashion"}</h4>
          <p className="text-sm leading-relaxed">
            {settings?.footerTagline || "Uniform manufacturer for schools, hospitals, corporates and industries."}
          </p>
          <div className="mt-4 flex gap-3">
            {settings?.facebookUrl && (
              <a href={settings.facebookUrl} target="_blank" rel="noreferrer" className="hover:text-white">
                <FacebookIcon />
              </a>
            )}
            {settings?.instagramUrl && (
              <a href={settings.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-white">
                <InstagramIcon />
              </a>
            )}
            {settings?.twitterUrl && (
              <a href={settings.twitterUrl} target="_blank" rel="noreferrer" className="hover:text-white">
                <TwitterIcon />
              </a>
            )}
            {settings?.youtubeUrl && (
              <a href={settings.youtubeUrl} target="_blank" rel="noreferrer" className="hover:text-white">
                <YoutubeIcon />
              </a>
            )}
          </div>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">Quick Links</h4>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/about" className="hover:text-white">About Us</Link></li>
            <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
            <li><Link to="/faq" className="hover:text-white">FAQ</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">Products</h4>
          <ul className="space-y-2 text-sm">
            {categories?.slice(0, 6).map((cat) => (
              <li key={cat.id}>
                <Link to={`/products/${cat.slug}`} className="hover:text-white">
                  {cat.displayName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">Contact</h4>
          <ul className="space-y-3 text-sm">
            {settings?.phonePrimary && (
              <li className="flex items-start gap-2">
                <Phone size={16} className="mt-0.5 shrink-0" />
                <a href={`tel:${settings.phonePrimary}`} className="hover:text-white">
                  {settings.phonePrimary}
                </a>
              </li>
            )}
            {settings?.email && (
              <li className="flex items-start gap-2">
                <Mail size={16} className="mt-0.5 shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-white">
                  {settings.email}
                </a>
              </li>
            )}
            {settings?.addressLine1 && (
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <span>
                  {settings.addressLine1}
                  {settings.city ? `, ${settings.city}` : ""}
                  {settings.state ? `, ${settings.state}` : ""}
                </span>
              </li>
            )}
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10 py-4 text-center text-xs text-gray-400">
        &copy; {year} {settings?.siteName || "Touch Fashion"}. All rights reserved.
      </div>
    </footer>
  );
}
