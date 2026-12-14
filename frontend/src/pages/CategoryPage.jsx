import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import SeoHead from "../components/seo/SeoHead";
import Container from "../components/ui/Container";
import Spinner from "../components/ui/Spinner";
import ErrorState from "../components/ui/ErrorState";
import ProductCard from "../components/home/ProductCard";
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
          <nav className="mb-3 text-xs text-gray-300">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-1.5">/</span>
            <span>Products</span>
            <span className="mx-1.5">/</span>
            <span className="text-white">{category.displayName}</span>
          </nav>
          <h1 className="text-3xl font-extrabold sm:text-4xl">{category.displayName}</h1>
          {category.description && <p className="mt-3 max-w-xl text-sm text-gray-200 sm:text-base">{category.description}</p>}
          <Link
            to="/contact"
            className="mt-6 inline-block rounded-md bg-accent-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-700"
          >
            Get a Quote
          </Link>
        </Container>
      </section>

      <Container className="py-12">
        {products.length === 0 ? (
          <p className="py-12 text-center text-gray-500">No products listed in this category yet.</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} categorySlug={categorySlug} />
            ))}
          </div>
        )}
      </Container>
    </>
  );
}
