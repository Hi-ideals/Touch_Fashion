import { Plus } from "lucide-react";

export default function AdminPageHeader({ title, subtitle, onAdd, addLabel = "Add New", actions }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900">{title}</h1>
        {subtitle && <p className="mt-0.5 text-sm text-gray-500">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-2">
        {actions}
        {onAdd && (
          <button
            onClick={onAdd}
            className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-brand-600 to-brand-700 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-900/10 transition-transform hover:-translate-y-0.5 hover:shadow-lg"
          >
            <Plus size={16} /> {addLabel}
          </button>
        )}
      </div>
    </div>
  );
}
