import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import SeoHead from "../components/seo/SeoHead";
import Container from "../components/ui/Container";
import Spinner from "../components/ui/Spinner";
import ErrorState from "../components/ui/ErrorState";
import ProductCard from "../components/home/ProductCard";
import Breadcrumb from "../components/ui/Breadcrumb";
import { getProductsByCategory } from "../api/public";
import { imageUrl } from "../api/client";

export default function CategoryPage() {
  const { categorySlug } = useParams();
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["products", categorySlug],
    queryFn: () => getProductsByCategory(categorySlug),
  });

  if (isLoading) return <Spinner />;
  if (isError) return <ErrorState message="Could not load this category." onRetry={refetch} />;

  const { category, products } = data;
  const parent = category.parent;
  const subCategories = category.children || [];
  const siblings = parent?.children || [];

  const crumbs = [
    { label: "Home", to: "/" },
    { label: "Products" },
    ...(parent ? [{ label: parent.displayName, to: `/products/${parent.slug}` }] : []),
    { label: category.displayName },
  ];

  return (
    <>
      <SeoHead title={category.displayName} description={category.description} />

      <section className="relative overflow-hidden bg-brand-900 py-14 text-white">
        {category.image && (
          <img
            src={imageUrl(category.image)}
            alt={category.displayName}
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
        )}
        <Container className="relative">
          <Breadcrumb dark items={crumbs} />
          <h1 className="text-3xl font-black leading-tight sm:text-4xl md:text-5xl">{category.displayName}</h1>
          {category.description && <p className="mt-3 max-w-xl text-sm text-gray-200 sm:text-base">{category.description}</p>}
          <Link
            to="/contact"
            className="mt-6 inline-block rounded-md bg-accent-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-700"
          >
            Get a Quote
          </Link>
        </Container>
      </section>

      {/* On a sub-category: links to its main category and the other sub-categories. */}
      {parent && siblings.length > 0 && (
        <div className="border-b border-gray-100 bg-gray-50">
          <Container className="flex flex-wrap items-center gap-2 py-4">
            <Link
              to={`/products/${parent.slug}`}
              className="rounded-full border border-gray-200 bg-white px-4 py-1.5 text-sm font-semibold text-gray-700 transition-colors hover:border-brand-300 hover:text-brand-700"
            >
              All {parent.displayName}
            </Link>
            {siblings.map((sibling) => (
              <Link
                key={sibling.id}
                to={`/products/${sibling.slug}`}
                aria-current={sibling.id === category.id ? "page" : undefined}
                className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors ${
                  sibling.id === category.id
                    ? "border-brand-600 bg-brand-600 text-white"
                    : "border-gray-200 bg-white text-gray-700 hover:border-brand-300 hover:text-brand-700"
                }`}
              >
                {sibling.displayName}
              </Link>
            ))}
          </Container>
        </div>
      )}

      {/* On a main category: a tile for each sub-category. */}
      {subCategories.length > 0 && (
        <Container className="pt-12">
          <h2 className="mb-5 text-xl font-black text-gray-900 sm:text-2xl">Browse by type</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
            {subCategories.map((sub) => (
              <Link
                key={sub.id}
                to={`/products/${sub.slug}`}
                className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-brand-600 to-brand-900">
                  {sub.image ? (
                    <img
                      src={imageUrl(sub.image)}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <span className="flex h-full w-full items-center justify-center text-5xl font-black text-white/30">
                      {sub.displayName.charAt(0)}
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between gap-2 p-3 sm:p-4">
                  <h3 className="text-sm font-bold text-gray-900 sm:text-base">{sub.displayName}</h3>
                  <ArrowRight size={16} className="shrink-0 text-brand-600 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      )}

      <Container className="py-12">
        {subCategories.length > 0 && products.length > 0 && (
          <h2 className="mb-5 text-xl font-black text-gray-900 sm:text-2xl">All {category.displayName}</h2>
        )}
        {products.length === 0 ? (
          subCategories.length === 0 && (
            <p className="py-12 text-center text-gray-500">No products listed in this category yet.</p>
          )
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} categorySlug={p.category?.slug || categorySlug} />
            ))}
          </div>
        )}
      </Container>
    </>
  );
}
