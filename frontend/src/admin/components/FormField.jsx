export default function FormField({ label, error, children, full, hint }) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      {label && <label className="mb-1.5 block text-sm font-medium text-gray-700">{label}</label>}
      {children}
      {hint && !error && <p className="mt-1 text-xs text-gray-400">{hint}</p>}
      {error && <p className="mt-1 text-xs text-red-600">{error.message}</p>}
    </div>
  );
}
