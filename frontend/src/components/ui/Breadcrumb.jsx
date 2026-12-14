import { Link } from "react-router-dom";

/**
 * items: [{ label, to }] - the last item has no `to` (current page).
 * dark: use on a dark/colored hero banner; omit on a plain white background.
 */
export default function Breadcrumb({ items, dark = false }) {
  return (
    <nav className="mb-3 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest">
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <span key={i} className="flex items-center gap-2">
            {item.to && !isLast ? (
              <Link
                to={item.to}
                className={dark ? "text-white/60 transition-colors hover:text-white" : "text-gray-400 transition-colors hover:text-brand-700"}
              >
                {item.label}
              </Link>
            ) : (
              <span className={dark ? "text-white" : "text-brand-700"}>{item.label}</span>
            )}
            {!isLast && <span className={dark ? "text-white/30" : "text-gray-300"}>/</span>}
          </span>
        );
      })}
    </nav>
  );
}
