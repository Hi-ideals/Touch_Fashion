import { Plus } from "lucide-react";

export default function AdminPageHeader({ title, onAdd, addLabel = "Add New", actions }) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
      <h1 className="text-xl font-bold text-gray-900">{title}</h1>
      <div className="flex items-center gap-2">
        {actions}
        {onAdd && (
          <button
            onClick={onAdd}
            className="flex items-center gap-1.5 rounded-md bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800"
          >
            <Plus size={16} /> {addLabel}
          </button>
        )}
      </div>
    </div>
  );
}
