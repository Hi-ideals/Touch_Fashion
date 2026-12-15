import { useRef, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Upload } from "lucide-react";
import AdminPageHeader from "../components/AdminPageHeader";
import DataTable from "../components/DataTable";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";
import FormField from "../components/FormField";
import ImageUploadField from "../components/ImageUploadField";
import ImageLightbox from "../components/ImageLightbox";
import { clientsApi, uploadApi } from "../../api/admin";
import { clientFormSchema } from "../schemas";
import { imageUrl } from "../../api/client";

function ClientForm({ item, onSubmit, onCancel, saving, serverError }) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(clientFormSchema),
    defaultValues: item || { isActive: true, sortOrder: 0, logo: "" },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <FormField label="Client Name *" error={errors.name}>
        <input {...register("name")} className="form-input" />
      </FormField>
      <FormField label="Sort Order" error={errors.sortOrder}>
        <input type="number" {...register("sortOrder")} className="form-input" />
      </FormField>
      <FormField label="Logo *" error={errors.logo} full>
        <ImageUploadField
          fit="contain"
          value={watch("logo")}
          onChange={(v) => setValue("logo", v, { shouldValidate: true })}
        />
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

export default function Clients() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["admin", "clients"], queryFn: () => clientsApi.list() });

  const [modalItem, setModalItem] = useState(undefined);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [serverError, setServerError] = useState("");
  const [previewImage, setPreviewImage] = useState(null);
  const [uploading, setUploading] = useState(false);
  const filesRef = useRef(null);

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ["admin", "clients"] });
    queryClient.invalidateQueries({ queryKey: ["clients"] });
  };

  const saveMutation = useMutation({
    mutationFn: (formData) => (modalItem ? clientsApi.update(modalItem.id, formData) : clientsApi.create(formData)),
    onSuccess: () => {
      invalidate();
      setModalItem(undefined);
    },
    onError: (err) => setServerError(err.response?.data?.error || "Failed to save client"),
  });

  const deleteMutation = useMutation({
    mutationFn: clientsApi.remove,
    onSuccess: () => {
      invalidate();
      setDeleteTarget(null);
    },
    onError: (err) => {
      alert(err.response?.data?.error || "Failed to delete client");
      setDeleteTarget(null);
    },
  });

  // One client per selected file, named after the file.
  const uploadMany = async (e) => {
    const files = [...(e.target.files || [])];
    e.target.value = "";
    if (!files.length) return;
    setUploading(true);
    const failed = [];
    let sortOrder = Math.max(0, ...(data || []).map((c) => c.sortOrder));
    for (const file of files) {
      try {
        const { path } = await uploadApi.single(file);
        const name = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim().slice(0, 160) || "Client";
        await clientsApi.create({ name, logo: path, sortOrder: ++sortOrder, isActive: true });
      } catch {
        failed.push(file.name);
      }
    }
    setUploading(false);
    invalidate();
    if (failed.length) alert(`Could not upload: ${failed.join(", ")}`);
  };

  return (
    <div>
      <AdminPageHeader
        title="Clients"
        onAdd={() => {
          setServerError("");
          setModalItem(null);
        }}
        actions={
          <>
            <button
              type="button"
              onClick={() => filesRef.current?.click()}
              disabled={uploading}
              className="flex items-center gap-1.5 rounded-lg border border-accent-200 bg-white px-4 py-2 text-sm font-semibold text-accent-700 hover:bg-accent-50 disabled:opacity-60"
            >
              <Upload size={16} /> {uploading ? "Uploading..." : "Upload Logos"}
            </button>
            <input ref={filesRef} type="file" accept="image/*" multiple className="hidden" onChange={uploadMany} />
          </>
        }
      />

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
            key: "logo",
            label: "",
            render: (row) => (
              <button
                type="button"
                onClick={() => setPreviewImage({ src: imageUrl(row.logo), alt: row.name })}
                className="block h-14 w-28 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-white p-1.5 transition-all hover:scale-105 hover:shadow-md"
                aria-label={`View ${row.name} logo`}
              >
                <img src={imageUrl(row.logo)} alt="" className="h-full w-full object-contain" />
              </button>
            ),
          },
          { key: "name", label: "Name", render: (row) => <span className="font-semibold text-gray-900">{row.name}</span> },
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

      <Modal open={modalItem !== undefined} onClose={() => setModalItem(undefined)} title={modalItem ? "Edit Client" : "Add Client"}>
        <ClientForm
          item={modalItem}
          onSubmit={(formData) => {
            setServerError("");
            saveMutation.mutate(formData);
          }}
          onCancel={() => setModalItem(undefined)}
          saving={saveMutation.isPending}
          serverError={serverError}
        />
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        message={`Delete client "${deleteTarget?.name}"? This cannot be undone.`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => deleteMutation.mutate(deleteTarget.id)}
        confirming={deleteMutation.isPending}
      />

      <ImageLightbox src={previewImage?.src} alt={previewImage?.alt} onClose={() => setPreviewImage(null)} />
    </div>
  );
}
