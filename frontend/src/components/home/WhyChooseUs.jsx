import { ShieldCheck, Truck, Palette, Clock, Award, Users, Star } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

const ICONS = { ShieldCheck, Truck, Palette, Clock, Award, Users, Star };

export default function WhyChooseUs({ page }) {
  if (!page?.content?.items?.length) return null;
  const { items, subtitle } = page.content;

  return (
    <section className="bg-gray-50 py-16">
      <Container>
        <SectionHeading eyebrow={subtitle} title={page.title || "Why Choose Us"} />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => {
            const Icon = ICONS[item.icon] || Star;
            return (
              <div key={i} className="rounded-xl bg-white p-6 text-center shadow-sm">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                  <Icon size={22} />
                </div>
                <h3 className="mb-2 font-semibold text-gray-900">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
