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
import ImageLightbox from "../components/ImageLightbox";
import { categoriesApi } from "../../api/admin";
import { categoryFormSchema } from "../schemas";
import { imageUrl } from "../../api/client";

function CategoryForm({ item, onSubmit, onCancel, saving, serverError }) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(categoryFormSchema),
    defaultValues: item || { isActive: true, sortOrder: 0 },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <FormField label="Slug *" error={errors.slug} hint="e.g. school-uniforms">
        <input {...register("slug")} className="form-input" disabled={!!item} />
      </FormField>
      <FormField label="Internal Name *" error={errors.name} hint='e.g. "School Uniforms"'>
        <input {...register("name")} className="form-input" />
      </FormField>
      <FormField label="Display Name *" error={errors.displayName} full>
        <input {...register("displayName")} className="form-input" />
      </FormField>
      <FormField label="Tagline" error={errors.tagline}>
        <input {...register("tagline")} className="form-input" />
      </FormField>
      <FormField label="Sort Order" error={errors.sortOrder}>
        <input type="number" {...register("sortOrder")} className="form-input" />
      </FormField>
      <FormField label="Description" error={errors.description} full>
        <textarea {...register("description")} rows={3} className="form-input" />
      </FormField>
      <FormField label="Image" full>
        <ImageUploadField value={watch("image")} onChange={(v) => setValue("image", v)} />
      </FormField>
      <FormField full>
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input type="checkbox" {...register("isActive")} className="h-4 w-4 rounded border-gray-300" />
          Active (visible on the site)
        </label>
      </FormField>

      {serverError && <p className="sm:col-span-2 text-sm text-red-600">{serverError}</p>}

      <div className="flex justify-end gap-2 sm:col-span-2">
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

export default function Categories() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["admin", "categories"], queryFn: categoriesApi.list });

  const [modalItem, setModalItem] = useState(undefined); // undefined = closed, null = create, object = edit
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [serverError, setServerError] = useState("");
  const [previewImage, setPreviewImage] = useState(null);

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["admin", "categories"] });

  const createMutation = useMutation({
    mutationFn: categoriesApi.create,
    onSuccess: () => {
      invalidate();
      setModalItem(undefined);
    },
    onError: (err) => setServerError(err.response?.data?.error || "Failed to create category"),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => categoriesApi.update(id, data),
    onSuccess: () => {
      invalidate();
      setModalItem(undefined);
    },
    onError: (err) => setServerError(err.response?.data?.error || "Failed to update category"),
  });

  const deleteMutation = useMutation({
    mutationFn: categoriesApi.remove,
    onSuccess: () => {
      invalidate();
      setDeleteTarget(null);
    },
    onError: (err) => {
      alert(err.response?.data?.error || "Failed to delete category");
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
      <AdminPageHeader title="Categories" onAdd={() => setModalItem(null)} />

      <DataTable
        isLoading={isLoading}
        rows={data}
        onEdit={(row) => {
          setServerError("");
          setModalItem(row);
        }}
        onDelete={setDeleteTarget}
        columns={[
          {
            key: "image",
            label: "",
            render: (row) =>
              row.image ? (
                <button
                  type="button"
                  onClick={() => setPreviewImage({ src: imageUrl(row.image), alt: row.displayName })}
                  className="block h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-100 transition-all hover:scale-105 hover:shadow-md"
                  aria-label={`View ${row.displayName} image`}
                >
                  <img src={imageUrl(row.image)} alt="" className="h-full w-full object-cover" />
                </button>
              ) : (
                <div className="h-14 w-14 shrink-0 rounded-xl border border-gray-200 bg-gray-100" />
              ),
          },
          { key: "displayName", label: "Name", render: (row) => <span className="font-semibold text-gray-900">{row.displayName}</span> },
          { key: "slug", label: "Slug" },
          { key: "sortOrder", label: "Order" },
          {
            key: "isActive",
            label: "Status",
            render: (row) => (
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${row.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                {row.isActive ? "Active" : "Hidden"}
              </span>
            ),
          },
        ]}
      />

      <ImageLightbox
        src={previewImage?.src}
        alt={previewImage?.alt}
        onClose={() => setPreviewImage(null)}
      />

      <Modal open={modalItem !== undefined} onClose={() => setModalItem(undefined)} title={modalItem ? "Edit Category" : "Add Category"}>
        <CategoryForm
          item={modalItem}
          onSubmit={handleSubmit}
          onCancel={() => setModalItem(undefined)}
          saving={createMutation.isPending || updateMutation.isPending}
          serverError={serverError}
        />
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        message={`Delete "${deleteTarget?.displayName}"? This cannot be undone.`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => deleteMutation.mutate(deleteTarget.id)}
        confirming={deleteMutation.isPending}
      />
    </div>
  );
}
