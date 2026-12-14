import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import AdminPageHeader from "../components/AdminPageHeader";
import DataTable from "../components/DataTable";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";
import FormField from "../components/FormField";
import ImageUploadField from "../components/ImageUploadField";
import { blogApi } from "../../api/admin";
import { blogFormSchema } from "../schemas";

function BlogForm({ item, onSubmit, onCancel, saving, serverError }) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(blogFormSchema),
    defaultValues: item || { isPublished: true },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField label="Title *" error={errors.title}>
          <input {...register("title")} className="form-input" />
        </FormField>
        <FormField label="Slug *" error={errors.slug} hint="used in the URL">
          <input {...register("slug")} className="form-input" />
        </FormField>
      </div>
      <FormField label="Excerpt" error={errors.excerpt} hint="short summary shown on the blog list">
        <textarea {...register("excerpt")} rows={2} className="form-input" />
      </FormField>
      <FormField label="Content *" error={errors.content} hint="separate paragraphs with a blank line">
        <textarea {...register("content")} rows={8} className="form-input" />
      </FormField>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField label="Cover Image">
          <ImageUploadField value={watch("coverImage")} onChange={(v) => setValue("coverImage", v)} />
        </FormField>
        <FormField label="Author" error={errors.author}>
          <input {...register("author")} className="form-input" />
        </FormField>
      </div>
      <FormField>
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input type="checkbox" {...register("isPublished")} className="h-4 w-4 rounded border-gray-300" />
          Published (visible on the site)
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

export default function Blog() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["admin", "blog"], queryFn: blogApi.list });

  const [modalItem, setModalItem] = useState(undefined);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [serverError, setServerError] = useState("");

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["admin", "blog"] });

  const createMutation = useMutation({
    mutationFn: blogApi.create,
    onSuccess: () => {
      invalidate();
      setModalItem(undefined);
    },
    onError: (err) => setServerError(err.response?.data?.error || "Failed to create post"),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => blogApi.update(id, data),
    onSuccess: () => {
      invalidate();
      setModalItem(undefined);
    },
    onError: (err) => setServerError(err.response?.data?.error || "Failed to update post"),
  });

  const deleteMutation = useMutation({
    mutationFn: blogApi.remove,
    onSuccess: () => {
      invalidate();
      setDeleteTarget(null);
    },
    onError: (err) => {
      alert(err.response?.data?.error || "Failed to delete post");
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
      <AdminPageHeader title="Blog Posts" onAdd={() => setModalItem(null)} />

      <DataTable
        isLoading={isLoading}
        rows={data}
        onEdit={(row) => {
          setServerError("");
          setModalItem(row);
        }}
        onDelete={setDeleteTarget}
        columns={[
          { key: "title", label: "Title" },
          { key: "author", label: "Author" },
          {
            key: "publishedAt",
            label: "Published",
            render: (r) => new Date(r.publishedAt).toLocaleDateString(),
          },
          {
            key: "isPublished",
            label: "Status",
            render: (row) => (
              <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${row.isPublished ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                {row.isPublished ? "Published" : "Draft"}
              </span>
            ),
          },
        ]}
      />

      <Modal open={modalItem !== undefined} onClose={() => setModalItem(undefined)} title={modalItem ? "Edit Post" : "Add Post"} wide>
        <BlogForm
          item={modalItem}
          onSubmit={handleSubmit}
          onCancel={() => setModalItem(undefined)}
          saving={createMutation.isPending || updateMutation.isPending}
          serverError={serverError}
        />
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        message={`Delete "${deleteTarget?.title}"? This cannot be undone.`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => deleteMutation.mutate(deleteTarget.id)}
        confirming={deleteMutation.isPending}
      />
    </div>
  );
}
