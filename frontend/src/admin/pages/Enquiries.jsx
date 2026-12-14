import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Eye } from "lucide-react";
import AdminPageHeader from "../components/AdminPageHeader";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";
import Spinner from "../../components/ui/Spinner";
import { enquiriesApi } from "../../api/admin";

const STATUS_OPTIONS = ["NEW", "CONTACTED", "CLOSED"];
const STATUS_STYLES = {
  NEW: "bg-amber-100 text-amber-700",
  CONTACTED: "bg-blue-100 text-blue-700",
  CLOSED: "bg-gray-100 text-gray-500",
};

export default function Enquiries() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["admin", "enquiries"], queryFn: enquiriesApi.list });
  const [statusFilter, setStatusFilter] = useState("");
  const [viewing, setViewing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["admin", "enquiries"] });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }) => enquiriesApi.updateStatus(id, status),
    onSuccess: invalidate,
    onError: (err) => alert(err.response?.data?.error || "Failed to update status"),
  });

  const deleteMutation = useMutation({
    mutationFn: enquiriesApi.remove,
    onSuccess: () => {
      invalidate();
      setDeleteTarget(null);
    },
    onError: (err) => {
      alert(err.response?.data?.error || "Failed to delete enquiry");
      setDeleteTarget(null);
    },
  });

  const filtered = statusFilter ? data?.filter((e) => e.status === statusFilter) : data;

  return (
    <div>
      <AdminPageHeader title="Enquiries" />

      <div className="mb-4 flex items-center gap-3">
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="form-input w-48">
          <option value="">All statuses</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        {data && <span className="text-sm text-gray-500">{filtered?.length} of {data.length} shown</span>}
      </div>

      {isLoading ? (
        <Spinner />
      ) : !filtered || filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-200 py-16 text-center text-sm text-gray-500">
          No enquiries yet.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-100 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-gray-100 text-sm">
            <thead className="bg-gray-50">
              <tr>
                {["Name", "Company", "Contact", "Category", "Quantity", "Received", "Status", ""].map((h) => (
                  <th key={h} className="whitespace-nowrap px-4 py-3 text-left font-semibold text-gray-600">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((e) => (
                <tr key={e.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{e.name}</td>
                  <td className="px-4 py-3 text-gray-700">{e.company || "-"}</td>
                  <td className="px-4 py-3 text-gray-700">
                    <div>{e.email}</div>
                    <div className="text-xs text-gray-400">{e.mobile}</div>
                  </td>
                  <td className="px-4 py-3 text-gray-700">{e.category || "-"}</td>
                  <td className="px-4 py-3 text-gray-700">{e.quantity || "-"}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-gray-500">{new Date(e.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <select
                      value={e.status}
                      onChange={(ev) => statusMutation.mutate({ id: e.id, status: ev.target.value })}
                      className={`rounded-full border-0 px-2 py-1 text-xs font-medium ${STATUS_STYLES[e.status]}`}
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-1.5">
                      <button onClick={() => setViewing(e)} className="rounded-md p-1.5 text-gray-500 hover:bg-brand-50 hover:text-brand-700" aria-label="View">
                        <Eye size={16} />
                      </button>
                      <button onClick={() => setDeleteTarget(e)} className="rounded-md p-1.5 text-gray-500 hover:bg-red-50 hover:text-red-600" aria-label="Delete">
                        ✕
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={!!viewing} onClose={() => setViewing(null)} title="Enquiry Details">
        {viewing && (
          <dl className="space-y-3 text-sm">
            {[
              ["Name", viewing.name],
              ["Company", viewing.company],
              ["Email", viewing.email],
              ["Mobile", viewing.mobile],
              ["Category", viewing.category],
              ["Quantity", viewing.quantity],
              ["Message", viewing.message],
              ["Received", new Date(viewing.createdAt).toLocaleString()],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs font-semibold uppercase tracking-wide text-gray-400">{label}</dt>
                <dd className="mt-0.5 whitespace-pre-wrap text-gray-800">{value || "-"}</dd>
              </div>
            ))}
          </dl>
        )}
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        message={`Delete the enquiry from "${deleteTarget?.name}"? This cannot be undone.`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => deleteMutation.mutate(deleteTarget.id)}
        confirming={deleteMutation.isPending}
      />
    </div>
  );
}
