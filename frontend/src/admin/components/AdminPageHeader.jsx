import { Plus } from "lucide-react";

export default function AdminPageHeader({ title, onAdd, addLabel = "Add New" }) {
  return (
    <div className="mb-5 flex items-center justify-between">
      <h1 className="text-xl font-bold text-gray-900">{title}</h1>
      {onAdd && (
        <button
          onClick={onAdd}
          className="flex items-center gap-1.5 rounded-md bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800"
        >
          <Plus size={16} /> {addLabel}
        </button>
      )}
    </div>
  );
}
