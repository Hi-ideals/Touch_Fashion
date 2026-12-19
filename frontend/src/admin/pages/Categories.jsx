import { useMemo, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CornerDownRight, Plus } from "lucide-react";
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

function CategoryForm({ item, mainCategories, onSubmit, onCancel, saving, serverError }) {
  const isEdit = !!item?.id;
  const hasSubs = (item?._count?.children || 0) > 0;
  // A form opened for a sub-category always needs a main category, so no "None" there.
  const forSub = item?.parentId != null;
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(categoryFormSchema),
    defaultValues: isEdit ? item : { isActive: true, sortOrder: 0, parentId: item?.parentId ?? null },
  });
  const isSub = watch("parentId") != null;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <FormField
        label="Main category"
        error={errors.parentId}
        hint={
          forSub
            ? "The main category this sub-category belongs to."
            : hasSubs
              ? "This category has sub-categories, so it stays a main category."
              : "Leave as “None” for a main category, or pick one to make this a sub-category."
        }
        full
      >
        <select
          {...register("parentId", { setValueAs: (v) => (v === "" || v == null ? null : Number(v)) })}
          disabled={hasSubs}
          className="form-input disabled:bg-gray-50 disabled:text-gray-400"
        >
          {!forSub && <option value="">None (this is a main category)</option>}
          {mainCategories
            .filter((c) => c.id !== item?.id)
            .map((c) => (
              <option key={c.id} value={c.id}>
                {c.displayName}
              </option>
            ))}
        </select>
      </FormField>
      <FormField label="Slug *" error={errors.slug} hint="e.g. school-uniforms (lowercase, no spaces)">
        <input {...register("slug")} className="form-input" disabled={isEdit} />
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
      <FormField label={isSub ? "Image (shown on the sub-category tile)" : "Image"} full>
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

  // undefined = closed; an object without an id = create (may carry a preset parentId); with an id = edit.
  const [modalItem, setModalItem] = useState(undefined);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [serverError, setServerError] = useState("");
  const [previewImage, setPreviewImage] = useState(null);

  const mainCategories = useMemo(() => (data || []).filter((c) => !c.parentId), [data]);

  // Each main category followed by its sub-categories.
  const rows = useMemo(
    () =>
      data
        ? mainCategories.flatMap((main) => [main, ...data.filter((c) => c.parentId === main.id)])
        : data,
    [data, mainCategories]
  );

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ["admin", "categories"] });
    queryClient.invalidateQueries({ queryKey: ["categories"] }); // the website menu
  };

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

  const openForm = (item) => {
    setServerError("");
    setModalItem(item);
  };

  const handleSubmit = (formData) => {
    setServerError("");
    if (modalItem?.id) updateMutation.mutate({ id: modalItem.id, data: formData });
    else createMutation.mutate(formData);
  };

  return (
    <div>
      <AdminPageHeader
        title="Categories"
        subtitle="Main categories and the sub-categories under them. Sub-categories appear in the website menu."
        onAdd={() => openForm({})}
        addLabel="Add Category"
        actions={
          <button
            type="button"
            onClick={() => openForm({ parentId: mainCategories[0]?.id ?? null })}
            disabled={!mainCategories.length}
            className="flex items-center gap-1.5 rounded-lg border border-accent-200 bg-white px-4 py-2.5 text-sm font-semibold text-accent-700 hover:bg-accent-50 disabled:opacity-60"
          >
            <Plus size={16} /> Add Sub-category
          </button>
        }
      />

      <DataTable
        isLoading={isLoading}
        rows={rows}
        onEdit={(row) => openForm(row)}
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
                  className={`block shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-100 transition-all hover:scale-105 hover:shadow-md ${
                    row.parentId ? "ml-4 h-10 w-10" : "h-14 w-14"
                  }`}
                  aria-label={`View ${row.displayName} image`}
                >
                  <img src={imageUrl(row.image)} alt="" className="h-full w-full object-cover" />
                </button>
              ) : (
                <div
                  className={`shrink-0 rounded-xl border border-gray-200 bg-gray-100 ${row.parentId ? "ml-4 h-10 w-10" : "h-14 w-14"}`}
                />
              ),
          },
          {
            key: "displayName",
            label: "Name",
            render: (row) => (
              <div>
                {row.parentId ? (
                  <span className="flex items-center gap-1.5 font-medium text-gray-800">
                    <CornerDownRight size={15} className="shrink-0 text-gray-400" /> {row.displayName}
                  </span>
                ) : (
                  <span className="font-semibold text-gray-900">{row.displayName}</span>
                )}
                <span className={`block text-xs font-medium text-gray-400 ${row.parentId ? "pl-[1.375rem]" : ""}`}>
                  {row._count?.products ?? 0} product{row._count?.products === 1 ? "" : "s"}
                  {row._count?.children ? ` · ${row._count.children} sub-categor${row._count.children === 1 ? "y" : "ies"}` : ""}
                </span>
              </div>
            ),
          },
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

      <Modal
        open={modalItem !== undefined}
        onClose={() => setModalItem(undefined)}
        title={`${modalItem?.id ? "Edit" : "Add"} ${(modalItem?.id ? modalItem.parentId : modalItem?.parentId != null) ? "Sub-category" : "Category"}`}
      >
        {modalItem !== undefined && (
          <CategoryForm
            item={modalItem}
            mainCategories={mainCategories}
            onSubmit={handleSubmit}
            onCancel={() => setModalItem(undefined)}
            saving={createMutation.isPending || updateMutation.isPending}
            serverError={serverError}
          />
        )}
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
