import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import AdminPageHeader from "../components/AdminPageHeader";
import DataTable from "../components/DataTable";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";
import FormField from "../components/FormField";
import { faqsApi } from "../../api/admin";
import { faqFormSchema } from "../schemas";

function FaqForm({ item, onSubmit, onCancel, saving, serverError }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(faqFormSchema),
    defaultValues: item || { isActive: true, sortOrder: 0 },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4">
      <FormField label="Question *" error={errors.question}>
        <input {...register("question")} className="form-input" />
      </FormField>
      <FormField label="Answer *" error={errors.answer}>
        <textarea {...register("answer")} rows={4} className="form-input" />
      </FormField>
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Category tag" error={errors.category} hint="optional grouping label">
          <input {...register("category")} className="form-input" />
        </FormField>
        <FormField label="Sort Order" error={errors.sortOrder}>
          <input type="number" {...register("sortOrder")} className="form-input" />
        </FormField>
      </div>
      <FormField>
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input type="checkbox" {...register("isActive")} className="h-4 w-4 rounded border-gray-300" />
          Active (visible on the site)
        </label>
      </FormField>

      {serverError && <p className="text-sm text-red-600">{serverError}</p>}

      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
          Cancel
        </button>
        <button type="submit" disabled={saving} className="rounded-lg bg-gradient-to-r from-brand-600 to-brand-700 px-4 py-2 text-sm font-semibold text-white shadow-md hover:shadow-lg disabled:opacity-60">
          {saving ? "Saving..." : "Save"}
        </button>
      </div>
    </form>
  );
}

export default function Faqs() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["admin", "faqs"], queryFn: faqsApi.list });

  const [modalItem, setModalItem] = useState(undefined);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [serverError, setServerError] = useState("");

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["admin", "faqs"] });

  const createMutation = useMutation({
    mutationFn: faqsApi.create,
    onSuccess: () => {
      invalidate();
      setModalItem(undefined);
    },
    onError: (err) => setServerError(err.response?.data?.error || "Failed to create FAQ"),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => faqsApi.update(id, data),
    onSuccess: () => {
      invalidate();
      setModalItem(undefined);
    },
    onError: (err) => setServerError(err.response?.data?.error || "Failed to update FAQ"),
  });

  const deleteMutation = useMutation({
    mutationFn: faqsApi.remove,
    onSuccess: () => {
      invalidate();
      setDeleteTarget(null);
    },
    onError: (err) => {
      alert(err.response?.data?.error || "Failed to delete FAQ");
      setDeleteTarget(null);
    },
  });

  const handleSubmit = (formData) => {
    setServerError("");
    if (modalItem) updateMutation.mutate({ id: modalItem.id, data: formData });
    else createMutation.mutate(formData);
  };

  return (
    <div>
      <AdminPageHeader title="FAQs" onAdd={() => setModalItem(null)} />

      <DataTable
        isLoading={isLoading}
        rows={data}
        onEdit={(row) => {
          setServerError("");
          setModalItem(row);
        }}
        onDelete={setDeleteTarget}
        columns={[
          { key: "question", label: "Question" },
          { key: "sortOrder", label: "Order" },
          {
            key: "isActive",
            label: "Status",
            render: (row) => (
              <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${row.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                {row.isActive ? "Active" : "Hidden"}
              </span>
            ),
          },
        ]}
      />

      <Modal open={modalItem !== undefined} onClose={() => setModalItem(undefined)} title={modalItem ? "Edit FAQ" : "Add FAQ"}>
        <FaqForm
          item={modalItem}
          onSubmit={handleSubmit}
          onCancel={() => setModalItem(undefined)}
          saving={createMutation.isPending || updateMutation.isPending}
          serverError={serverError}
        />
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        message="Delete this FAQ? This cannot be undone."
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => deleteMutation.mutate(deleteTarget.id)}
        confirming={deleteMutation.isPending}
      />
    </div>
  );
}
