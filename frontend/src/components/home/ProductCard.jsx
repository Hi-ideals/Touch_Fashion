import { Link } from "react-router-dom";
import { imageUrl } from "../../api/client";

export default function ProductCard({ product, categorySlug }) {
  return (
    <Link
      to={`/products/${categorySlug}/${product.slug}`}
      className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-lg"
    >
      <div className="aspect-[4/5] w-full overflow-hidden bg-gray-100">
        <img
          src={imageUrl(product.img)}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-3 sm:p-4">
        <h3 className="line-clamp-2 text-sm font-bold text-gray-900 sm:text-base">{product.name}</h3>
        {product.minOrderQty && (
          <p className="mt-1 text-xs font-semibold text-gray-500">
            Min. Order: <span className="font-bold text-gray-700">{product.minOrderQty}</span>
          </p>
        )}
      </div>
    </Link>
  );
}
