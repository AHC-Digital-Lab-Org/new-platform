export default function Placeholder({ label, className = '', hideLabel = false }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`flex items-center justify-center rounded-2xl border-2 border-dashed border-brand-title/50 bg-white/50 p-4 text-center text-sm font-medium text-brand-dark ${className}`}
    >
      {!hideLabel && label}
    </div>
  );
}
