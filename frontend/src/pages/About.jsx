import { useQuery } from "@tanstack/react-query";
import SeoHead from "../components/seo/SeoHead";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Breadcrumb from "../components/ui/Breadcrumb";
import Spinner from "../components/ui/Spinner";
import WhyChooseUs from "../components/home/WhyChooseUs";
import { getPage } from "../api/public";
import { imageUrl } from "../api/client";

export default function About() {
  const { data: page, isLoading } = useQuery({
    queryKey: ["pages", "about"],
    queryFn: () => getPage("about"),
  });
  const { data: whyChooseUsPage } = useQuery({
    queryKey: ["pages", "whyChooseUs"],
    queryFn: () => getPage("whyChooseUs"),
  });

  if (isLoading) return <Spinner />;

  const content = page?.content || {};

  return (
    <>
      <SeoHead title="About Us" description={content.paragraphs?.[0]} />

      <section className="bg-brand-900 py-14 text-center text-white">
        <Container>
          <div className="flex justify-center">
            <Breadcrumb dark items={[{ label: "Home", to: "/" }, { label: "About Us" }]} />
          </div>
          <h1 className="text-3xl font-black leading-tight sm:text-4xl md:text-5xl">{page?.title || "About Us"}</h1>
        </Container>
      </section>

      <section className="py-16">
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading center={false} title={content.heading || "Who We Are"} />
            <div className="space-y-4 text-sm leading-relaxed text-gray-700 sm:text-base">
              {(content.paragraphs || []).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {content.stats?.length > 0 && (
              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-gray-200 pt-6">
                {content.stats.map((s, i) => (
                  <div key={i}>
                    <p className="text-2xl font-black text-brand-800 sm:text-3xl">{s.value}</p>
                    <p className="text-xs font-bold uppercase tracking-wide text-gray-500 sm:text-sm">{s.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="overflow-hidden rounded-xl shadow-md">
            <img src={imageUrl("/images/about-team.webp")} alt="Our team" className="h-full w-full object-cover" />
          </div>
        </Container>
      </section>

      <WhyChooseUs page={whyChooseUsPage} />
    </>
  );
}
