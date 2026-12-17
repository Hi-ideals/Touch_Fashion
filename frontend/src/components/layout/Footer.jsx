import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ShieldCheck, MessageCircle } from "lucide-react";
import Container from "../ui/Container";
import { FacebookIcon, InstagramIcon, TwitterIcon, YoutubeIcon } from "../ui/SocialIcons";
import { useSettings, useCategories } from "../../hooks/usePublicData";
import { whatsappUrl } from "../../lib/whatsapp";
import BrandLogo from "../ui/BrandLogo";

function ColumnHeading({ children }) {
  return (
    <h4 className="mb-5 flex items-center gap-2.5 text-xs font-bold uppercase tracking-widest text-white">
      <span className="h-4 w-0.5 bg-brand-500" />
      {children}
    </h4>
  );
}

export default function Footer() {
  const { data: settings } = useSettings();
  const { data: categories } = useCategories();
  const year = new Date().getFullYear();
  const waUrl = whatsappUrl(settings, "Hi, I'd like a quote for bulk uniforms");

  const socialLinks = [
    { url: settings?.facebookUrl, Icon: FacebookIcon, label: "Facebook" },
    { url: settings?.instagramUrl, Icon: InstagramIcon, label: "Instagram" },
    { url: settings?.twitterUrl, Icon: TwitterIcon, label: "Twitter" },
    { url: settings?.youtubeUrl, Icon: YoutubeIcon, label: "YouTube" },
  ].filter((s) => s.url);

  return (
    <footer className="relative overflow-hidden bg-[#0a0e18] text-slate-400">
      <div className="pointer-events-none absolute -top-16 right-0 h-64 w-64 rounded-full bg-brand-600/10 blur-3xl" />

      <Container className="relative grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            {settings?.logoUrl ? (
              <BrandLogo settings={settings} onDark className="h-12" />
            ) : (
              <>
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-brand-600 text-sm font-extrabold text-white">
                  {(settings?.siteName || "TF").slice(0, 2).toUpperCase()}
                </span>
                <span>
                  <span className="block text-lg font-extrabold leading-tight text-white">
                    {settings?.siteName || "Touch Fashion"}
                  </span>
                  {settings?.tagline && (
                    <span className="block text-[11px] font-bold uppercase tracking-widest text-slate-500">
                      {settings.tagline}
                    </span>
                  )}
                </span>
              </>
            )}
          </Link>
          <p className="mt-4 text-sm leading-relaxed">
            {settings?.footerTagline || "Uniform manufacturer for schools, hospitals, corporates and industries."}
          </p>

          {settings?.isoCertification && (
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-brand-700 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-brand-400">
              <ShieldCheck size={13} /> {settings.isoCertification} Certified
            </span>
          )}

          {socialLinks.length > 0 && (
            <div className="mt-5 flex gap-2.5">
              {socialLinks.map(({ url, Icon, label }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-md bg-brand-700/90 text-white transition-colors hover:bg-brand-600"
                >
                  <Icon />
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <ColumnHeading>Our Products</ColumnHeading>
          <ul className="space-y-2.5 text-sm">
            {categories?.slice(0, 9).map((cat) => (
              <li key={cat.id}>
                <Link to={`/products/${cat.slug}`} className="transition-colors hover:text-white">
                  {cat.displayName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <ColumnHeading>Quick Links</ColumnHeading>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/" className="transition-colors hover:text-white">Home</Link></li>
            <li><Link to="/about" className="transition-colors hover:text-white">About Us</Link></li>
            <li><Link to="/gallery" className="transition-colors hover:text-white">Gallery</Link></li>
            <li><Link to="/blog" className="transition-colors hover:text-white">Blog</Link></li>
            <li><Link to="/faq" className="transition-colors hover:text-white">FAQ</Link></li>
            <li><Link to="/contact" className="transition-colors hover:text-white">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <ColumnHeading>Contact Us</ColumnHeading>
          <ul className="space-y-4 text-sm">
            {settings?.phonePrimary && (
              <li className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-brand-700/90 text-white">
                  <Phone size={15} />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500">Phone</p>
                  <a href={`tel:${settings.phonePrimary}`} className="font-semibold text-slate-200 transition-colors hover:text-white">
                    {settings.phonePrimary}
                  </a>
                </div>
              </li>
            )}
            {settings?.email && (
              <li className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-brand-700/90 text-white">
                  <Mail size={15} />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500">Email</p>
                  <a href={`mailto:${settings.email}`} className="font-semibold text-slate-200 transition-colors hover:text-white">
                    {settings.email}
                  </a>
                </div>
              </li>
            )}
            {settings?.addressLine1 && (
              <li className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-brand-700/90 text-white">
                  <MapPin size={15} />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500">Location</p>
                  <p className="font-semibold text-slate-200">
                    {settings.addressLine1}
                    {settings.city ? `, ${settings.city}` : ""}
                    {settings.state ? `, ${settings.state}` : ""}
                    {settings.postalCode ? `, ${settings.postalCode}` : ""}
                  </p>
                </div>
              </li>
            )}
          </ul>

          {waUrl && (
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 flex items-center justify-center gap-2 rounded-md bg-green-600 py-2.5 text-sm font-bold text-white transition-colors hover:bg-green-700"
            >
              <MessageCircle size={16} /> Chat on WhatsApp
            </a>
          )}
        </div>
      </Container>

      <div className="relative border-t border-white/10">
        {/* Extra right padding keeps the floating buttons from covering this text. */}
        <Container className="flex flex-col items-start justify-between gap-2 py-5 !pr-20 text-xs font-medium text-slate-500 sm:flex-row sm:items-center">
          <p>
            Copyright &copy; {year} {settings?.siteName || "Touch Fashion"}. All rights reserved.
          </p>
          {settings?.isoCertification && (
            <p className="font-bold uppercase tracking-wide text-brand-500">{settings.isoCertification} Certified</p>
          )}
          <p>
            Developed By :{" "}
            <a
              href="https://hiideals.com/"
              target="_blank"
              rel="noreferrer"
              className="font-bold text-slate-300 transition-colors hover:text-white hover:underline"
            >
              Hi-Ideals
            </a>
          </p>
        </Container>
      </div>
    </footer>
  );
}
