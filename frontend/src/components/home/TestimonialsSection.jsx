import { Star, Quote } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

export default function TestimonialsSection({ testimonials }) {
  if (!testimonials?.length) return null;

  return (
    <section className="py-16">
      <Container>
        <SectionHeading eyebrow="Testimonials" title="What Our Customers Say" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.id} className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
              <Quote className="mb-3 text-brand-200" size={28} />
              <p className="mb-4 text-sm leading-relaxed text-gray-700">{t.quote}</p>
              <div className="flex items-center gap-0.5 text-accent-500">
                {Array.from({ length: t.rating || 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <div className="mt-3">
                <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                <p className="text-xs text-gray-500">
                  {t.role}
                  {t.company ? `, ${t.company}` : ""}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
