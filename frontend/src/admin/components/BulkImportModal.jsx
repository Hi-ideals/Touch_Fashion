import { useRef, useState } from "react";
import { Download, CheckCircle2, XCircle } from "lucide-react";
import Modal from "./Modal";
import { productsApi } from "../../api/admin";

export default function BulkImportModal({ open, onClose, onImported }) {
  const excelRef = useRef(null);
  const imagesRef = useRef(null);
  const [excelFile, setExcelFile] = useState(null);
  const [imageFiles, setImageFiles] = useState([]);
  const [importing, setImporting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const reset = () => {
    setExcelFile(null);
    setImageFiles([]);
    setResult(null);
    setError("");
    if (excelRef.current) excelRef.current.value = "";
    if (imagesRef.current) imagesRef.current.value = "";
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleImport = async () => {
    if (!excelFile) {
      setError("Please choose the filled-in Excel file first.");
      return;
    }
    setImporting(true);
    setError("");
    try {
      const data = await productsApi.bulkImport(excelFile, imageFiles);
      setResult(data);
      if (data.created > 0 || data.updated > 0) onImported();
    } catch (err) {
      setError(err.response?.data?.error || "Import failed. Check the file and try again.");
    } finally {
      setImporting(false);
    }
  };

  return (
    <Modal open={open} onClose={handleClose} title="Bulk Import Products" wide>
      <div className="space-y-5">
        <div className="rounded-lg bg-gray-50 p-4">
          <p className="mb-2 text-sm text-gray-700">
            1. Download the sample sheet, fill in up to ~100 products (one row each), using the "Valid
            Category Slugs" tab for the exact category names.
          </p>
          <p className="mb-3 text-sm text-gray-700">
            2. For each row's "Image Filename" column, give the exact filename of an image you'll also
            attach below (e.g. <code className="rounded bg-gray-200 px-1">navy-shirt-1.jpg</code>).
          </p>
          <button
            type="button"
            onClick={() => productsApi.downloadBulkImportTemplate()}
            className="flex items-center gap-1.5 rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
          >
            <Download size={14} /> Download Sample Template
          </button>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Filled-in Excel File *</label>
          <input
            ref={excelRef}
            type="file"
            accept=".xlsx"
            onChange={(e) => setExcelFile(e.target.files?.[0] || null)}
            className="form-input"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Product Images ({imageFiles.length} selected)
          </label>
          <input
            ref={imagesRef}
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => setImageFiles([...(e.target.files || [])])}
            className="form-input"
          />
          <p className="mt-1 text-xs text-gray-400">
            Select every image referenced in the sheet's "Image Filename" column, up to 100 at once.
          </p>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        {result && (
          <div className="rounded-lg border border-gray-200 p-4">
            <div className="mb-3 flex flex-wrap gap-4 text-sm">
              <span className="font-semibold text-green-700">{result.created} created</span>
              <span className="font-semibold text-blue-700">{result.updated} updated</span>
              <span className="font-semibold text-red-700">{result.failed} failed</span>
              <span className="text-gray-400">({result.totalRows} rows total)</span>
            </div>
            {result.rows.length > 0 && (
              <div className="max-h-64 overflow-y-auto">
                <table className="min-w-full text-xs">
                  <tbody className="divide-y divide-gray-100">
                    {result.rows.map((r) => (
                      <tr key={r.row}>
                        <td className="py-1.5 pr-2 text-gray-400">Row {r.row}</td>
                        <td className="py-1.5 pr-2 font-medium text-gray-800">{r.name}</td>
                        <td className="py-1.5">
                          {r.status === "failed" ? (
                            <span className="flex items-center gap-1 text-red-600">
                              <XCircle size={12} /> {r.error}
                            </span>
                          ) : (
                            <span className="flex items-center gap-1 text-green-600">
                              <CheckCircle2 size={12} /> {r.status}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            {result ? "Close" : "Cancel"}
          </button>
          {!result && (
            <button
              type="button"
              onClick={handleImport}
              disabled={importing}
              className="rounded-lg bg-gradient-to-r from-brand-600 to-brand-700 px-4 py-2 text-sm font-semibold text-white shadow-md hover:shadow-lg disabled:opacity-60"
            >
              {importing ? "Importing..." : "Import"}
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
}
