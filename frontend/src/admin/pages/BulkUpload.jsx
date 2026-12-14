import { useRef, useState } from "react";
import { UploadCloud, Copy, Check } from "lucide-react";
import { imageUrl } from "../../api/client";
import { uploadApi } from "../../api/admin";

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className="flex items-center gap-1 rounded-md border border-gray-200 px-2 py-1 text-xs text-gray-600 hover:bg-gray-50"
    >
      {copied ? <Check size={12} /> : <Copy size={12} />}
      {copied ? "Copied" : "Copy path"}
    </button>
  );
}

export default function BulkUpload() {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");

  const handleFiles = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploading(true);
    setError("");
    try {
      const { files: uploaded } = await uploadApi.bulk(files);
      setResults((prev) => [...uploaded, ...prev]);
    } catch (err) {
      setError(err.response?.data?.error || "Bulk upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div>
      <h1 className="mb-1 text-xl font-bold text-gray-900">Bulk Upload</h1>
      <p className="mb-5 text-sm text-gray-500">
        Upload many images at once (e.g. a batch of real product photos). Each one is saved and listed below with its
        path — open the relevant product, category or other item and paste the path in, or use "Replace image" there
        and pick it from the gallery.
      </p>

      <div className="rounded-xl border-2 border-dashed border-gray-300 bg-white p-10 text-center">
        <UploadCloud size={32} className="mx-auto mb-3 text-gray-400" />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="rounded-md bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800 disabled:opacity-60"
        >
          {uploading ? "Uploading..." : "Select Images"}
        </button>
        <p className="mt-2 text-xs text-gray-400">Up to 50 images per batch</p>
        <input ref={inputRef} type="file" accept="image/*" multiple className="hidden" onChange={handleFiles} />
      </div>

      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      {results.length > 0 && (
        <div className="mt-6">
          <h2 className="mb-3 text-sm font-semibold text-gray-700">{results.length} uploaded this session</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {results.map((r) => (
              <div key={r.filename} className="rounded-lg border border-gray-100 bg-white p-2 shadow-sm">
                <div className="aspect-square w-full overflow-hidden rounded-md bg-gray-100">
                  <img src={imageUrl(r.path)} alt={r.originalName} className="h-full w-full object-cover" />
                </div>
                <p className="mt-1.5 truncate text-xs text-gray-500" title={r.originalName}>
                  {r.originalName}
                </p>
                <div className="mt-1">
                  <CopyButton text={r.path} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
