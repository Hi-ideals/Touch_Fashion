import { useCallback, useRef, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Upload, Play } from "lucide-react";
import AdminPageHeader from "../components/AdminPageHeader";
import DataTable from "../components/DataTable";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";
import FormField from "../components/FormField";
import ImageUploadField from "../components/ImageUploadField";
import ImageLightbox from "../components/ImageLightbox";
import { galleryApi, uploadApi } from "../../api/admin";
import { imageUrl } from "../../api/client";
import { youtubeId } from "../../lib/youtube";

const thumbnail = (item) =>
  item.type === "VIDEO" ? `https://i.ytimg.com/vi/${youtubeId(item.videoUrl || "")}/mqdefault.jpg` : imageUrl(item.image);

function ItemForm({ item, onSubmit, onCancel, saving, serverError }) {
  const isVideo = item.type === "VIDEO";
  const [form, setForm] = useState({
    image: item.image || "",
    videoUrl: item.videoUrl || "",
    title: item.title || "",
    sortOrder: item.sortOrder ?? 0,
    isActive: item.isActive ?? true,
  });
  const [error, setError] = useState("");
  const set = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const videoId = isVideo ? youtubeId(form.videoUrl) : null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isVideo && !videoId) return setError("Paste a YouTube video link.");
    if (!isVideo && !form.image) return setError("Upload a photo.");
    setError("");
    return onSubmit({
      type: item.type,
      image: isVideo ? null : form.image,
      videoUrl: isVideo ? form.videoUrl.trim() : null,
      title: form.title.trim(),
      sortOrder: Number(form.sortOrder) || 0,
      isActive: form.isActive,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
      {isVideo ? (
        <FormField label="YouTube link *">
          <input
            value={form.videoUrl}
            onChange={(e) => set("videoUrl", e.target.value)}
            placeholder="https://www.youtube.com/watch?v=..."
            className="form-input"
          />
          {videoId && (
            <img
              src={`https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`}
              alt="Video preview"
              className="mt-2 w-48 rounded-lg"
            />
          )}
        </FormField>
      ) : (
        <FormField label="Photo *">
          <ImageUploadField value={form.image} onChange={(v) => set("image", v)} />
        </FormField>
      )}
      <FormField label="Caption (optional)">
        <input value={form.title} onChange={(e) => set("title", e.target.value)} maxLength={160} className="form-input" />
      </FormField>
      <FormField label="Order" hint="Lower numbers show first. Equal numbers show newest first.">
        <input type="number" value={form.sortOrder} onChange={(e) => set("sortOrder", e.target.value)} className="form-input" />
      </FormField>
      <label className="flex items-center gap-2 text-sm text-gray-700">
        <input
          type="checkbox"
          checked={form.isActive}
          onChange={(e) => set("isActive", e.target.checked)}
          className="h-4 w-4 rounded border-gray-300"
        />
        Active (visible on the site)
      </label>

      {(error || serverError) && <p className="text-sm text-red-600">{error || serverError}</p>}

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

export default function Gallery() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["admin", "gallery"], queryFn: () => galleryApi.list() });

  const [modalItem, setModalItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [serverError, setServerError] = useState("");
  const [previewImage, setPreviewImage] = useState(null);
  const [uploading, setUploading] = useState("");
  const filesRef = useRef(null);
  const closePreview = useCallback(() => setPreviewImage(null), []);

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ["admin", "gallery"] });
    queryClient.invalidateQueries({ queryKey: ["gallery"] });
  };

  const openForm = (item) => {
    setServerError("");
    setModalItem(item);
  };

  const saveMutation = useMutation({
    mutationFn: (formData) => (modalItem.id ? galleryApi.update(modalItem.id, formData) : galleryApi.create(formData)),
    onSuccess: () => {
      invalidate();
      setModalItem(null);
    },
    onError: (err) => setServerError(err.response?.data?.error || "Failed to save"),
  });

  const deleteMutation = useMutation({
    mutationFn: galleryApi.remove,
    onSuccess: () => {
      invalidate();
      setDeleteTarget(null);
    },
    onError: (err) => {
      alert(err.response?.data?.error || "Failed to delete");
      setDeleteTarget(null);
    },
  });

  // One gallery photo per selected file.
  const uploadMany = async (e) => {
    const files = [...(e.target.files || [])];
    e.target.value = "";
    if (!files.length) return;
    const failed = [];
    for (const [index, file] of files.entries()) {
      setUploading(`Uploading ${index + 1} of ${files.length}...`);
      try {
        const { path } = await uploadApi.single(file);
        await galleryApi.create({ type: "PHOTO", image: path });
      } catch (err) {
        failed.push(`${file.name}: ${err.response?.data?.error || "upload failed"}`);
      }
    }
    setUploading("");
    invalidate();
    if (failed.length) alert(`Could not upload:\n${failed.join("\n")}`);
  };

  return (
    <div>
      <AdminPageHeader
        title="Gallery"
        subtitle="Photos up to 5 MB each. They appear on the Gallery page of the website."
        onAdd={() => openForm({ type: "VIDEO" })}
        addLabel="Add Video"
        actions={
          <>
            <button
              type="button"
              onClick={() => filesRef.current?.click()}
              disabled={!!uploading}
              className="flex items-center gap-1.5 rounded-lg border border-accent-200 bg-white px-4 py-2.5 text-sm font-semibold text-accent-700 hover:bg-accent-50 disabled:opacity-60"
            >
              <Upload size={16} /> {uploading || "Upload Photos"}
            </button>
            <input ref={filesRef} type="file" accept="image/*" multiple className="hidden" onChange={uploadMany} />
          </>
        }
      />

      <DataTable
        isLoading={isLoading}
        rows={data}
        emptyMessage="Nothing in the gallery yet. Upload photos or add a YouTube video."
        onEdit={openForm}
        onDelete={setDeleteTarget}
        columns={[
          {
            key: "preview",
            label: "",
            render: (row) => (
              <button
                type="button"
                onClick={() =>
                  row.type === "VIDEO"
                    ? window.open(row.videoUrl.startsWith("http") ? row.videoUrl : `https://${row.videoUrl}`, "_blank", "noopener")
                    : setPreviewImage({ src: imageUrl(row.image), alt: row.title })
                }
                className="relative block h-16 w-28 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-50 transition-all hover:scale-105 hover:shadow-md"
                aria-label={row.type === "VIDEO" ? "Open video on YouTube" : "View photo"}
              >
                <img src={thumbnail(row)} alt="" className="h-full w-full object-cover" />
                {row.type === "VIDEO" && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/30 text-white">
                    <Play size={22} fill="currentColor" />
                  </span>
                )}
              </button>
            ),
          },
          { key: "title", label: "Caption", render: (row) => row.title || <span className="text-gray-400">-</span> },
          { key: "type", label: "Type", render: (row) => (row.type === "VIDEO" ? "Video" : "Photo") },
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

      <Modal
        open={!!modalItem}
        onClose={() => setModalItem(null)}
        title={`${modalItem?.id ? "Edit" : "Add"} ${modalItem?.type === "VIDEO" ? "Video" : "Photo"}`}
      >
        {modalItem && (
          <ItemForm
            item={modalItem}
            onSubmit={(formData) => {
              setServerError("");
              saveMutation.mutate(formData);
            }}
            onCancel={() => setModalItem(null)}
            saving={saveMutation.isPending}
            serverError={serverError}
          />
        )}
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        message={`Delete this ${deleteTarget?.type === "VIDEO" ? "video" : "photo"} from the gallery? This cannot be undone.`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => deleteMutation.mutate(deleteTarget.id)}
        confirming={deleteMutation.isPending}
      />

      <ImageLightbox src={previewImage?.src} alt={previewImage?.alt} onClose={closePreview} />
    </div>
  );
}
