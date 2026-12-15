import { useQuery } from "@tanstack/react-query";
import SeoHead from "../components/seo/SeoHead";
import HeroSlider from "../components/home/HeroSlider";
import TrustMarquee from "../components/home/TrustMarquee";
import OneBrandSection from "../components/home/OneBrandSection";
import CategoriesGrid from "../components/home/CategoriesGrid";
import WhyChooseUs from "../components/home/WhyChooseUs";
import ClientsSection from "../components/home/ClientsSection";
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
          <TrustMarquee settings={settings} />

          <OneBrandSection categories={categories} />
          {SHOW_CATEGORIES_GRID && <CategoriesGrid categories={categories} />}
          <WhyChooseUs page={whyChooseUsPage} />
          <ClientsSection />
          <TestimonialsSection testimonials={testimonials} />
        </>
      )}
    </>
  );
}
