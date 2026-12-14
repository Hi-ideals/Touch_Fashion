import { Scissors, ShieldCheck, Clock, BadgeCheck, Star, Globe } from "lucide-react";

export default function TrustMarquee({ settings }) {
  const items = [
    { icon: Scissors, label: "Custom Tailoring" },
    { icon: ShieldCheck, label: "Premium Quality Fabric" },
    { icon: Clock, label: "On-Time Guarantee" },
    settings?.isoCertification && { icon: BadgeCheck, label: `${settings.isoCertification} Certified` },
    settings?.yearsExperience && { icon: Star, label: `${settings.yearsExperience} Years Experience` },
    { icon: Globe, label: "Proudly Made in India" },
  ].filter(Boolean);

  // See HeroSlider's ticker for why this repeats so many times and scales duration accordingly.
  const COPIES = 6;
  const duration = Math.max(items.length * 4, 20) * (COPIES / 2);

  return (
    <div className="overflow-hidden border-y border-white/10 bg-accent-700 py-3">
      <div className="marquee-track flex w-max gap-10" style={{ animationDuration: `${duration}s` }}>
        {Array.from({ length: COPIES }, () => items).flat().map((item, i) => (
          <div key={i} className="flex shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-wide text-white">
            <item.icon size={16} className="text-brand-400" />
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
}
