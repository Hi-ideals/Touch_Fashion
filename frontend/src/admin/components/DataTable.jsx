import { Pencil, Trash2 } from "lucide-react";
import Spinner from "../../components/ui/Spinner";

export default function DataTable({
  columns,
  rows,
  isLoading,
  onEdit,
  onDelete,
  emptyMessage = "No records yet.",
  rowKey = "id",
  maxHeight, // e.g. "60vh" - enables a vertically scrolling body with a sticky header
}) {
  if (isLoading) return <Spinner />;

  if (!rows || rows.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-200 bg-white/50 py-16 text-center text-sm text-gray-500">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm shadow-gray-200/60">
      <div className="overflow-auto" style={maxHeight ? { maxHeight } : undefined}>
        <table className="min-w-full divide-y divide-gray-100">
          <thead className={maxHeight ? "sticky top-0 z-10" : ""}>
            <tr className="bg-gradient-to-r from-brand-50 to-accent-50/40">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="whitespace-nowrap px-4 py-3.5 text-left text-xs font-extrabold uppercase tracking-wider text-brand-800"
                >
                  {col.label}
                </th>
              ))}
              {(onEdit || onDelete) && (
                <th className="px-4 py-3.5 text-right text-xs font-extrabold uppercase tracking-wider text-brand-800">Actions</th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {rows.map((row) => (
              <tr key={row[rowKey]} className="transition-colors hover:bg-brand-50/40">
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3.5 align-middle text-[15px] text-gray-700">
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
                {(onEdit || onDelete) && (
                  <td className="px-4 py-3.5 text-right">
                    <div className="flex justify-end gap-1.5">
                      {onEdit && (
                        <button
                          onClick={() => onEdit(row)}
                          className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-accent-100 hover:text-accent-700"
                          aria-label="Edit"
                        >
                          <Pencil size={17} />
                        </button>
                      )}
                      {onDelete && (
                        <button
                          onClick={() => onDelete(row)}
                          className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-brand-100 hover:text-brand-700"
                          aria-label="Delete"
                        >
                          <Trash2 size={17} />
                        </button>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
