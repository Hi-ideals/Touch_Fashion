import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Eye, Target, CheckCircle2, MessageCircle } from "lucide-react";
import SeoHead from "../components/seo/SeoHead";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Breadcrumb from "../components/ui/Breadcrumb";
import Spinner from "../components/ui/Spinner";
import WhyChooseUs from "../components/home/WhyChooseUs";
import ClientsSection from "../components/home/ClientsSection";
import VideoSection from "../components/about/VideoSection";
import { getPage } from "../api/public";
import { imageUrl } from "../api/client";
import { useSettings } from "../hooks/usePublicData";
import { whatsappUrl } from "../lib/whatsapp";
import { CONTENT_ICONS } from "../lib/contentIcons";
import { ABOUT_DEFAULTS } from "../lib/aboutDefaults";

export default function About() {
  const { data: page, isLoading } = useQuery({
    queryKey: ["pages", "about"],
    queryFn: () => getPage("about"),
  });
  const { data: whyChooseUsPage } = useQuery({
    queryKey: ["pages", "whyChooseUs"],
    queryFn: () => getPage("whyChooseUs"),
  });
  const { data: visionMissionPage } = useQuery({
    queryKey: ["pages", "visionMission"],
    queryFn: () => getPage("visionMission"),
  });
  const { data: valuesPage } = useQuery({
    queryKey: ["pages", "values"],
    queryFn: () => getPage("values"),
  });
  const { data: videosPage } = useQuery({
    queryKey: ["pages", "videos"],
    queryFn: () => getPage("videos"),
  });
  const { data: settings } = useSettings();
  const waUrl = whatsappUrl(settings, "Hi, I'd like a quote for bulk uniforms");

  if (isLoading) return <Spinner />;

  const content = page?.content || {};
  // null means never saved (use the default text); undefined means still loading.
  const visionMission = visionMissionPage === null ? ABOUT_DEFAULTS.visionMission : visionMissionPage;
  const values = valuesPage === null ? ABOUT_DEFAULTS.values : valuesPage;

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

      <VideoSection page={videosPage} />

      <WhyChooseUs page={whyChooseUsPage} />
      <ClientsSection />

      {/* Vision & Mission */}
      {visionMission && (
        <section className="bg-gray-50 py-16">
          <Container>
            <SectionHeading title={visionMission.title || "Vision & Mission"} />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {[
                { Icon: Eye, ...visionMission.content?.vision },
                { Icon: Target, ...visionMission.content?.mission },
              ]
                .filter((card) => card.title || card.text)
                .map(({ Icon, title, text }, i) => (
                  <div
                    key={i}
                    className="group rounded-xl border border-gray-200 bg-white p-7 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                      <Icon size={22} />
                    </span>
                    <h3 className="mt-5 text-lg font-extrabold text-gray-900">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">{text}</p>
                  </div>
                ))}
            </div>
          </Container>
        </section>
      )}

      {/* Our Values */}
      {values?.content?.items?.length > 0 && (
        <section className="py-16">
          <Container>
            <SectionHeading title={values.title || "Our Values"} />
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {values.content.items.map((item, i) => {
                const { Icon } = CONTENT_ICONS[item.icon] || CONTENT_ICONS.Star;
                return (
                  <div
                    key={i}
                    className="group rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-gray-100 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                      <Icon size={20} />
                    </span>
                    <h4 className="mt-4 text-base font-extrabold text-gray-900">{item.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </Container>
        </section>
      )}

      {/* Get a Quote CTA */}
      <section className="border-t border-gray-100 bg-gray-50 py-14">
        <Container className="flex flex-col items-center justify-between gap-8 lg:flex-row">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-600">
              <span className="h-0.5 w-6 bg-brand-600" /> Get a Quote
            </p>
            <h2 className="mt-3 text-2xl font-black uppercase leading-tight text-accent-900 sm:text-3xl md:text-4xl">
              Let's Get Your
              <br />
              <span className="text-brand-600">Team Uniformed</span>
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-2 text-sm font-medium text-gray-600 sm:grid-cols-2">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-brand-600" /> Bulk orders welcome
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-brand-600" /> Custom logo & embroidery
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-brand-600" /> Pan-India delivery
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-brand-600" /> Quick quote turnaround
              </span>
            </div>
          </div>

          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link
              to="/contact"
              className="flex items-center justify-center gap-2 rounded-md bg-brand-600 px-6 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-brand-700"
            >
              Request a Quote &rarr;
            </Link>
            {waUrl && (
              <a
                href={waUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-md border border-gray-300 bg-white px-6 py-3.5 text-sm font-bold text-gray-800 transition-colors hover:border-brand-300 hover:text-brand-700"
              >
                <MessageCircle size={16} /> WhatsApp Us
              </a>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
