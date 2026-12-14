import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import AdminPageHeader from "../components/AdminPageHeader";
import DataTable from "../components/DataTable";
import Modal from "../components/Modal";
import FormField from "../components/FormField";
import { pagesApi } from "../../api/admin";

function PageForm({ item, onSubmit, onCancel, saving, serverError }) {
  const [key, setKey] = useState(item?.key || "");
  const [title, setTitle] = useState(item?.title || "");
  const [contentText, setContentText] = useState(item ? JSON.stringify(item.content, null, 2) : "{\n  \n}");
  const [jsonError, setJsonError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!key.trim()) {
      setJsonError("Key is required");
      return;
    }
    let parsed;
    try {
      parsed = JSON.parse(contentText);
    } catch {
      setJsonError("Content must be valid JSON");
      return;
    }
    setJsonError("");
    onSubmit(key.trim(), { title, content: parsed });
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
      <FormField label="Key *" hint='Unique identifier used by the frontend, e.g. "whyChooseUs", "about"'>
        <input
          value={key}
          onChange={(e) => setKey(e.target.value)}
          disabled={!!item}
          className="form-input"
        />
      </FormField>
      <FormField label="Title">
        <input value={title} onChange={(e) => setTitle(e.target.value)} className="form-input" />
      </FormField>
      <FormField label="Content (JSON) *" error={jsonError ? { message: jsonError } : null}>
        <textarea
          value={contentText}
          onChange={(e) => setContentText(e.target.value)}
          rows={14}
          className="form-input font-mono text-xs"
          spellCheck={false}
        />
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

export default function PagesAdmin() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["admin", "pages"], queryFn: pagesApi.list });

  const [modalItem, setModalItem] = useState(undefined);
  const [serverError, setServerError] = useState("");

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["admin", "pages"] });

  const saveMutation = useMutation({
    mutationFn: ({ key, data }) => pagesApi.upsert(key, data),
    onSuccess: () => {
      invalidate();
      setModalItem(undefined);
    },
    onError: (err) => setServerError(err.response?.data?.error || "Failed to save content"),
  });

  const deleteMutation = useMutation({
    mutationFn: pagesApi.remove,
    onSuccess: invalidate,
    onError: (err) => alert(err.response?.data?.error || "Failed to delete"),
  });

  return (
    <div>
      <AdminPageHeader title="Page Content" onAdd={() => setModalItem(null)} addLabel="Add Content Block" />
      <p className="mb-4 -mt-3 text-sm text-gray-500">
        Structured content blocks used across the site, like the "Why Choose Us" section on the homepage. Edited as raw JSON.
      </p>

      <DataTable
        isLoading={isLoading}
        rows={data}
        rowKey="key"
        onEdit={(row) => {
          setServerError("");
          setModalItem(row);
        }}
        onDelete={(row) => {
          if (confirm(`Delete page content "${row.key}"?`)) deleteMutation.mutate(row.key);
        }}
        columns={[
          { key: "key", label: "Key" },
          { key: "title", label: "Title" },
          { key: "updatedAt", label: "Updated", render: (r) => new Date(r.updatedAt).toLocaleString() },
        ]}
      />

      <Modal open={modalItem !== undefined} onClose={() => setModalItem(undefined)} title={modalItem ? `Edit "${modalItem.key}"` : "Add Content Block"} wide>
        <PageForm
          item={modalItem}
          onSubmit={(key, data) => {
            setServerError("");
            saveMutation.mutate({ key, data });
          }}
          onCancel={() => setModalItem(undefined)}
          saving={saveMutation.isPending}
          serverError={serverError}
        />
      </Modal>
    </div>
  );
}
