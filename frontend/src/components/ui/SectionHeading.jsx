export default function SectionHeading({ eyebrow, title, subtitle, center = true }) {
  return (
    <div className={`mb-10 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <span className="mb-2 inline-block text-xs font-bold uppercase tracking-widest text-accent-600">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl font-black leading-tight text-gray-900 sm:text-4xl md:text-5xl">{title}</h2>
      {subtitle && <p className="mt-3 text-sm text-gray-600 sm:text-base">{subtitle}</p>}
    </div>
  );
}
