import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { MessageCircle, Package, Truck } from "lucide-react";
import SeoHead from "../components/seo/SeoHead";
import Container from "../components/ui/Container";
import Spinner from "../components/ui/Spinner";
import ErrorState from "../components/ui/ErrorState";
import Breadcrumb from "../components/ui/Breadcrumb";
import { getProduct } from "../api/public";
import { imageUrl } from "../api/client";
import { useSettings } from "../hooks/usePublicData";
import { whatsappUrl } from "../lib/whatsapp";
import { categoryLabel } from "../lib/categoryOptions";

export default function ProductPage() {
  const { categorySlug, productSlug } = useParams();
  const { data: settings } = useSettings();
  const { data: product, isLoading, isError, refetch } = useQuery({
    queryKey: ["product", categorySlug, productSlug],
    queryFn: () => getProduct(categorySlug, productSlug),
  });

  const gallery = [product?.img, ...(product?.images?.map((i) => i.img) || [])].filter(Boolean);
  const [activeImage, setActiveImage] = useState(0);

  if (isLoading) return <Spinner />;
  if (isError) return <ErrorState message="Could not load this product." onRetry={refetch} />;

  const waUrl = whatsappUrl(settings, `Hi, I'm interested in ${product.name}`);

  return (
    <>
      <SeoHead title={product.name} description={product.description} />

      <Container className="py-6">
        <Breadcrumb
          items={[
            { label: "Home", to: "/" },
            ...(product.category?.parent
              ? [{ label: product.category.parent.displayName, to: `/products/${product.category.parent.slug}` }]
              : []),
            { label: product.category?.displayName, to: `/products/${product.category?.slug || categorySlug}` },
            { label: product.name },
          ]}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="mx-auto w-full max-w-[30rem]">
            <div className="aspect-[2/3] w-full overflow-hidden rounded-xl bg-gray-100">
              <img
                src={imageUrl(gallery[activeImage])}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>
            {gallery.length > 1 && (
              <div className="mt-3 flex gap-2 overflow-x-auto">
                {gallery.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 ${
                      i === activeImage ? "border-brand-600" : "border-transparent"
                    }`}
                  >
                    <img src={imageUrl(img)} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-accent-600">
              {categoryLabel(product.category)}
            </span>
            <h1 className="mt-1.5 text-2xl font-black leading-tight text-gray-900 sm:text-3xl md:text-4xl">{product.name}</h1>
            <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">{product.description}</p>

            <div className="mt-6 grid grid-cols-2 gap-4">
              {product.minOrderQty && (
                <div className="rounded-lg bg-gray-50 p-4">
                  <Package className="mb-1.5 text-brand-700" size={18} />
                  <p className="text-xs font-bold uppercase tracking-wide text-gray-400">Min. Order</p>
                  <p className="text-base font-extrabold text-gray-900">{product.minOrderQty}</p>
                </div>
              )}
              {product.deliveryDays && (
                <div className="rounded-lg bg-gray-50 p-4">
                  <Truck className="mb-1.5 text-brand-700" size={18} />
                  <p className="text-xs font-bold uppercase tracking-wide text-gray-400">Delivery</p>
                  <p className="text-base font-extrabold text-gray-900">{product.deliveryDays}</p>
                </div>
              )}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="flex-1 rounded-md bg-accent-600 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-accent-700"
              >
                Get a Quote
              </Link>
              {waUrl && (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-md bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
                >
                  <MessageCircle size={16} /> WhatsApp Us
                </a>
              )}
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
