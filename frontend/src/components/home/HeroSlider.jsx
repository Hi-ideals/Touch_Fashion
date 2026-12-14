import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { imageUrl } from "../../api/client";

export default function HeroSlider({ slides }) {
  const [index, setIndex] = useState(0);

  const next = useCallback(() => setIndex((i) => (i + 1) % slides.length), [slides.length]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [next, slides.length]);

  if (!slides?.length) return null;

  const hasBadges = slides.some((s) => s.badge);
  // Repeat the badge list enough times that one full set's width reliably
  // exceeds the viewport, so the -50% loop point never shows a gap on wide
  // screens. Duration scales with the copy count so the scroll speed per
  // item stays constant regardless of how many copies are rendered.
  const TICKER_COPIES = 6;
  const marqueeDuration = Math.max(slides.length * 3, 15) * (TICKER_COPIES / 2);

  return (
    <section className="w-full">
      <div className="relative h-[60vh] min-h-[420px] w-full overflow-hidden bg-brand-900 sm:h-[70vh]">
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              i === index ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <img src={imageUrl(slide.image)} alt={slide.title} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
            <div className="container-page absolute inset-0 flex items-center">
              <div className="max-w-xl text-white">
                {slide.badge && (
                  <span className="mb-3 inline-block rounded-full bg-accent-600 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
                    {slide.badge}
                  </span>
                )}
                <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">{slide.title}</h1>
                {slide.subtitle && <p className="mt-4 text-sm text-gray-200 sm:text-base">{slide.subtitle}</p>}
                {slide.ctaHref && (
                  <Link
                    to={slide.ctaHref}
                    className="mt-6 inline-block rounded-md bg-accent-600 px-6 py-3 text-sm font-semibold text-white hover:bg-accent-700"
                  >
                    {slide.ctaText || "Learn More"}
                  </Link>
                )}
              </div>
            </div>
          </div>
        ))}

        {slides.length > 1 && (
          <>
            <button
              onClick={prev}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-white/20 p-2 text-white backdrop-blur hover:bg-white/30 sm:block"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={next}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-white/20 p-2 text-white backdrop-blur hover:bg-white/30 sm:block"
            >
              <ChevronRight size={22} />
            </button>
          </>
        )}
      </div>

      {/* Category ticker: auto-scrolling badge strip synced to the active slide, plus counter + nav */}
      {slides.length > 1 && (
        <div className="flex items-stretch border-t-2 border-brand-500 bg-[#121212]">
          <div className="flex-1 overflow-hidden">
            {hasBadges ? (
              <div
                className="marquee-track flex w-max"
                style={{ animationDuration: `${marqueeDuration}s` }}
              >
                {Array.from({ length: TICKER_COPIES }, () => slides).flat().map((slide, i) => {
                  const realIndex = i % slides.length;
                  const isActive = realIndex === index;
                  return (
                    <button
                      key={`${slide.id}-${i}`}
                      onClick={() => setIndex(realIndex)}
                      className={`shrink-0 whitespace-nowrap px-5 py-3 text-xs font-bold uppercase tracking-wide transition-colors ${
                        isActive ? "bg-brand-600 text-white" : "text-gray-400 hover:text-white"
                      }`}
                    >
                      {slide.badge || slide.title}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="h-full" />
            )}
          </div>

          <div className="flex shrink-0 items-center gap-3 bg-[#121212] px-4">
            <span className="text-sm font-bold text-white">
              {String(index + 1).padStart(2, "0")}
              <span className="text-gray-500"> / {String(slides.length).padStart(2, "0")}</span>
            </span>
            <button
              onClick={prev}
              aria-label="Previous slide"
              className="flex h-8 w-8 items-center justify-center rounded-md bg-white/10 text-white hover:bg-white/20"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={next}
              aria-label="Next slide"
              className="flex h-8 w-8 items-center justify-center rounded-md bg-brand-600 text-white hover:bg-brand-700"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
