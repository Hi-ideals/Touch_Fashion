import { useState, useRef } from "react";
import { X, Plus } from "lucide-react";
import { imageUrl } from "../../api/client";
import { productsApi, uploadApi } from "../../api/admin";

export default function ProductGallery({ productId, images, onChange }) {
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef(null);

  const addImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { path } = await uploadApi.single(file);
      const created = await productsApi.addImage(productId, { img: path, sortOrder: images.length });
      onChange([...images, created]);
    } catch (err) {
      alert(err.response?.data?.error || "Failed to add image");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const removeImage = async (imageId) => {
    try {
      await productsApi.removeImage(productId, imageId);
      onChange(images.filter((i) => i.id !== imageId));
    } catch (err) {
      alert(err.response?.data?.error || "Failed to remove image");
    }
  };

  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-gray-700">Extra Gallery Photos</label>
      <div className="flex flex-wrap gap-2">
        {images.map((img) => (
          <div key={img.id} className="group relative h-16 w-16 overflow-hidden rounded-lg border border-gray-200">
            <img src={imageUrl(img.img)} alt="" className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={() => removeImage(img.id)}
              className="absolute inset-0 flex items-center justify-center bg-black/50 text-white opacity-0 group-hover:opacity-100"
            >
              <X size={16} />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="flex h-16 w-16 items-center justify-center rounded-lg border border-dashed border-gray-300 text-gray-400 hover:border-brand-400 hover:text-brand-600 disabled:opacity-60"
        >
          <Plus size={20} />
        </button>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={addImage} />
      </div>
    </div>
  );
}
