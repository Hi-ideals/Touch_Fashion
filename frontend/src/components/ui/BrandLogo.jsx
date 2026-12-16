import { imageUrl } from "../../api/client";

// The bundled logo has a second version with white lettering for dark backgrounds.
const DARK_VARIANTS = { "/images/brand-logo.png": "/images/brand-logo-dark-bg.png" };

export default function BrandLogo({ settings, onDark = false, className = "" }) {
  const darkVariant = onDark ? DARK_VARIANTS[settings.logoUrl] : null;
  const img = (
    <img
      src={imageUrl(darkVariant || settings.logoUrl)}
      alt={settings.siteName}
      className={`w-auto max-w-full object-contain ${className}`}
    />
  );

  // A logo uploaded from the admin panel has no dark version, so give it a white backing.
  if (onDark && !darkVariant) return <span className="inline-block rounded-lg bg-white px-3 py-2">{img}</span>;
  return img;
}
