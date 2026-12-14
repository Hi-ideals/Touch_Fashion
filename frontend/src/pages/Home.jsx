import { useQuery } from "@tanstack/react-query";
import SeoHead from "../components/seo/SeoHead";
import HeroSlider from "../components/home/HeroSlider";
import OneBrandSection from "../components/home/OneBrandSection";
import CategoriesGrid from "../components/home/CategoriesGrid";
import WhyChooseUs from "../components/home/WhyChooseUs";
import TestimonialsSection from "../components/home/TestimonialsSection";
import Spinner from "../components/ui/Spinner";
import { useHeroSlides, useCategories, useTestimonials, useSettings } from "../hooks/usePublicData";
import { getPage } from "../api/public";

// Hidden for now per request; flip back to true to bring the section back.
const SHOW_CATEGORIES_GRID = false;

export default function Home() {
  const { data: settings } = useSettings();
  const { data: slides, isLoading: slidesLoading } = useHeroSlides();
  const { data: categories, isLoading: catsLoading } = useCategories();
  const { data: testimonials } = useTestimonials();
  const { data: whyChooseUsPage } = useQuery({
    queryKey: ["pages", "whyChooseUs"],
    queryFn: () => getPage("whyChooseUs"),
  });

  const loading = slidesLoading || catsLoading;

  return (
    <>
      <SeoHead description={settings?.footerTagline} />

      {loading ? (
        <Spinner />
      ) : (
        <>
          <HeroSlider slides={slides} />

          {settings && (
            <div className="bg-white py-6 shadow-sm">
              <div className="container-page grid grid-cols-2 gap-4 text-center sm:grid-cols-4">
                {settings.isoCertification && (
                  <div>
                    <p className="text-lg font-bold text-brand-800">{settings.isoCertification}</p>
                    <p className="text-xs text-gray-500">Certified</p>
                  </div>
                )}
                {settings.yearsExperience && (
                  <div>
                    <p className="text-lg font-bold text-brand-800">{settings.yearsExperience}</p>
                    <p className="text-xs text-gray-500">Years of Experience</p>
                  </div>
                )}
                <div>
                  <p className="text-lg font-bold text-brand-800">Pan India</p>
                  <p className="text-xs text-gray-500">Delivery</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-brand-800">Custom</p>
                  <p className="text-xs text-gray-500">Logo Branding</p>
                </div>
              </div>
            </div>
          )}

          <OneBrandSection categories={categories} />
          {SHOW_CATEGORIES_GRID && <CategoriesGrid categories={categories} />}
          <WhyChooseUs page={whyChooseUsPage} />
          <TestimonialsSection testimonials={testimonials} />
        </>
      )}
    </>
  );
}
