import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { imageUrl } from "../../api/client";

export default function CategoriesGrid({ categories }) {
  if (!categories?.length) return null;

  return (
    <section className="py-16">
      <Container>
        <SectionHeading
          eyebrow="What we make"
          title="Our Uniform Categories"
          subtitle="Bulk-manufactured uniforms for every institution, with custom branding available on every category."
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/products/${cat.slug}`}
              className="group relative overflow-hidden rounded-xl bg-gray-100 shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="aspect-square w-full overflow-hidden">
                <img
                  src={imageUrl(cat.image)}
                  alt={cat.displayName}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/10 to-transparent p-3">
                <span className="text-sm font-semibold text-white sm:text-base">{cat.displayName}</span>
                <span className="mt-1 flex items-center gap-1 text-xs text-gray-200 opacity-0 transition-opacity group-hover:opacity-100">
                  View products <ArrowRight size={12} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
