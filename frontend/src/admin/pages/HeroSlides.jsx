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
import { heroSlidesApi } from "../../api/admin";
import { heroSlideFormSchema } from "../schemas";
import { imageUrl } from "../../api/client";

function SlideForm({ item, onSubmit, onCancel, saving, serverError }) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(heroSlideFormSchema),
    defaultValues: item || { isActive: true, sortOrder: 0 },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <FormField label="Title *" error={errors.title} full>
        <input {...register("title")} className="form-input" />
      </FormField>
      <FormField label="Subtitle" error={errors.subtitle} full>
        <textarea {...register("subtitle")} rows={2} className="form-input" />
      </FormField>
      <FormField label="Image *" error={errors.image} full>
        <ImageUploadField value={watch("image")} onChange={(v) => setValue("image", v, { shouldValidate: true })} />
      </FormField>
      <FormField label="Badge" error={errors.badge} hint='e.g. "Corporate"'>
        <input {...register("badge")} className="form-input" />
      </FormField>
      <FormField label="Sort Order" error={errors.sortOrder}>
        <input type="number" {...register("sortOrder")} className="form-input" />
      </FormField>
      <FormField label="Button Text" error={errors.ctaText}>
        <input {...register("ctaText")} className="form-input" />
      </FormField>
      <FormField label="Button Link" error={errors.ctaHref} hint="e.g. /products/corporate-uniforms">
        <input {...register("ctaHref")} className="form-input" />
      </FormField>
      <FormField full>
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input type="checkbox" {...register("isActive")} className="h-4 w-4 rounded border-gray-300" />
          Active (visible on the homepage)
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

export default function HeroSlides() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["admin", "hero-slides"], queryFn: heroSlidesApi.list });

  const [modalItem, setModalItem] = useState(undefined);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [serverError, setServerError] = useState("");
  const [previewImage, setPreviewImage] = useState(null);

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["admin", "hero-slides"] });

  const createMutation = useMutation({
    mutationFn: heroSlidesApi.create,
    onSuccess: () => {
      invalidate();
      setModalItem(undefined);
    },
    onError: (err) => setServerError(err.response?.data?.error || "Failed to create slide"),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => heroSlidesApi.update(id, data),
    onSuccess: () => {
      invalidate();
      setModalItem(undefined);
    },
    onError: (err) => setServerError(err.response?.data?.error || "Failed to update slide"),
  });

  const deleteMutation = useMutation({
    mutationFn: heroSlidesApi.remove,
    onSuccess: () => {
      invalidate();
      setDeleteTarget(null);
    },
    onError: (err) => {
      alert(err.response?.data?.error || "Failed to delete slide");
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
      <AdminPageHeader title="Hero Slides" onAdd={() => setModalItem(null)} />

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
                  onClick={() => setPreviewImage({ src: imageUrl(row.image), alt: row.title })}
                  className="block h-14 w-24 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-100 transition-all hover:scale-105 hover:shadow-md"
                  aria-label={`View ${row.title} image`}
                >
                  <img src={imageUrl(row.image)} alt="" className="h-full w-full object-cover" />
                </button>
              ) : (
                <div className="h-14 w-24 shrink-0 rounded-xl border border-gray-200 bg-gray-100" />
              ),
          },
          { key: "title", label: "Title", render: (row) => <span className="font-semibold text-gray-900">{row.title}</span> },
          { key: "badge", label: "Badge" },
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

      <Modal open={modalItem !== undefined} onClose={() => setModalItem(undefined)} title={modalItem ? "Edit Slide" : "Add Slide"}>
        <SlideForm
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
