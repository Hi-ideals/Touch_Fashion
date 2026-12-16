import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Container from "../ui/Container";
import { imageUrl } from "../../api/client";

// Short, original taglines per category (not copied from any reference site).
const TAGLINES = {
  "school-uniforms": "Crisp style for every classroom",
  "corporate-uniforms": "Sharp looks. Stronger brand.",
  "hospital-uniforms": "Hygienic, comfortable, dependable",
  "industrial-uniforms": "Rugged wear for demanding work",
  "security-uniforms": "Authority you can see",
  "housekeeping-uniforms": "Tidy, tough, trusted",
  "safety-jackets": "Stay seen. Stay safe.",
  "t-shirts": "Your brand, worn with pride",
  "hotel-uniforms": "Grace at every greeting",
};

// Solid footer-card color per category.
const CARD_COLORS = {
  "school-uniforms": "#92400e",
  "corporate-uniforms": "#1f2c4f",
  "hospital-uniforms": "#115e59",
  "industrial-uniforms": "#9a3412",
  "security-uniforms": "#1e293b",
  "housekeeping-uniforms": "#960808",
  "safety-jackets": "#854d0e",
  "t-shirts": "#3730a3",
  "hotel-uniforms": "#292524",
};

// Original AI-generated studio cutouts made for this section (plain background,
// no logos) - kept separate from each category's regular flat-lay thumbnail
// (category.image), which is used elsewhere (nav, category page header, etc).
const CUTOUT_IMAGES = {
  "school-uniforms": "/images/onebrand/school-uniforms.png",
  "corporate-uniforms": "/images/onebrand/corporate-uniforms.png",
  "hospital-uniforms": "/images/onebrand/hospital-uniforms.png",
  "industrial-uniforms": "/images/onebrand/industrial-uniforms.png",
  "security-uniforms": "/images/onebrand/security-uniforms.png",
  "housekeeping-uniforms": "/images/onebrand/housekeeping-uniforms.png",
  "safety-jackets": "/images/onebrand/safety-jackets.png",
  "hotel-uniforms": "/images/onebrand/hotel-uniforms.png",
};

export default function OneBrandSection({ categories }) {
  if (!categories?.length) return null;

  return (
    <section className="bg-white py-16 sm:py-20">
      <Container>
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="mb-2 inline-block text-xs font-bold uppercase tracking-widest text-brand-600">
            Our Collections
          </span>
          <h2 className="text-3xl font-black uppercase leading-tight sm:text-4xl md:text-5xl">
            <span className="text-accent-700">One Brand.</span>{" "}
            <span className="text-brand-700">Every Uniform.</span>
          </h2>
          <p className="mt-4 text-sm text-gray-500 sm:text-base">
            From school corridors to factory floors, hospital wards to corporate halls — we craft
            uniforms that define every profession.
          </p>
        </div>

        {/* auto-rows-fr keeps every row, and so every card, the same height. */}
        <div className="grid auto-rows-fr grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-6">
          {categories.map((cat) => {
            const color = CARD_COLORS[cat.slug] || "#1f2c4f";
            const cutout = CUTOUT_IMAGES[cat.slug];
            return (
              <Link key={cat.id} to={`/products/${cat.slug}`} className="group relative flex flex-col pt-4">
                <div className="relative z-10 flex h-48 items-end justify-center sm:h-64">
                  <img
                    src={cutout ? imageUrl(cutout) : imageUrl(cat.image)}
                    alt={cat.displayName}
                    loading="lazy"
                    // Same 3:4 frame for every photo, so categories without a cutout match the rest.
                    className={`aspect-[3/4] h-full w-auto object-cover transition-transform duration-300 group-hover:scale-105 ${
                      cutout ? "" : "rounded-t-lg"
                    }`}
                  />
                </div>
                <div
                  className="relative z-0 -mt-10 flex flex-1 flex-col rounded-lg p-3 pt-12 shadow-md transition-transform duration-300 group-hover:-translate-y-1 sm:p-4 sm:pt-14"
                  style={{ backgroundColor: color }}
                >
                  <span className="mb-1.5 block h-0.5 w-7 bg-brand-400 sm:mb-2 sm:w-8" />
                  <p className="text-[9px] font-semibold uppercase tracking-wide text-gray-300 sm:text-[11px]">
                    {TAGLINES[cat.slug] || cat.tagline}
                  </p>
                  <h3 className="mb-2 mt-0.5 text-sm font-extrabold uppercase leading-snug text-white sm:mb-3 sm:mt-1 sm:text-lg">
                    {cat.displayName}
                  </h3>
                  <span className="mt-auto inline-flex items-center gap-1 self-start rounded-md bg-black/25 px-2 py-1 text-[10px] font-semibold text-white transition-colors group-hover:bg-black/40 sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs">
                    View Collection <ArrowRight size={11} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
