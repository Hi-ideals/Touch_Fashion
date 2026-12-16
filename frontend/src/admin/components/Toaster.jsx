import { useEffect, useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { subscribeToast } from "../../lib/toast";

/** Shows the latest success message at the top right for a few seconds. */
export default function Toaster() {
  const [toast, setToast] = useState(null);

  useEffect(() => subscribeToast(setToast), []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed right-4 top-20 z-[100]">
      {toast && (
        <div className="pointer-events-auto flex items-center gap-3 rounded-xl border border-green-200 border-l-4 border-l-green-600 bg-white py-3 pl-4 pr-3 shadow-xl">
          <CheckCircle2 size={20} className="shrink-0 text-green-600" />
          <p className="text-sm font-semibold text-gray-900">{toast.message}</p>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Close message"
            className="rounded-md p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
          >
            <X size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
