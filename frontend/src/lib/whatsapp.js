export function whatsappUrl(settings, prefilledText) {
  if (!settings?.whatsappNumber) return null;
  const text = prefilledText ? `?text=${encodeURIComponent(prefilledText)}` : "";
  return `https://wa.me/${settings.whatsappNumber}${text}`;
}
