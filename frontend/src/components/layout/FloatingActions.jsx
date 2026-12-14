import { Phone, MessageCircle } from "lucide-react";
import { useSettings } from "../../hooks/usePublicData";
import { whatsappUrl } from "../../lib/whatsapp";

export default function FloatingActions() {
  const { data: settings } = useSettings();
  if (!settings) return null;
  const waUrl = whatsappUrl(settings);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-3 sm:hidden">
      {settings.phonePrimary && (
        <a
          href={`tel:${settings.phonePrimary}`}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-700 text-white shadow-lg"
          aria-label="Call us"
        >
          <Phone size={20} />
        </a>
      )}
      {waUrl && (
        <a
          href={waUrl}
          target="_blank"
          rel="noreferrer"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-green-600 text-white shadow-lg"
          aria-label="WhatsApp us"
        >
          <MessageCircle size={20} />
        </a>
      )}
    </div>
  );
}
