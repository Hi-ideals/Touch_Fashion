import { Helmet } from "react-helmet-async";
import { useSettings } from "../../hooks/usePublicData";

export default function SeoHead({ title, description }) {
  const { data: settings } = useSettings();
  const siteName = settings?.siteName || "Touch Fashion";
  const fullTitle = title ? `${title} | ${siteName}` : `${siteName} - ${settings?.tagline || "Uniform Manufacturer"}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
    </Helmet>
  );
}
