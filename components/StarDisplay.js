export default function StarDisplay({ value, size = "sm" }) {
  const n = Math.min(5, Math.max(0, Math.round(Number(value) || 0)));
  const cls = size === "lg" ? "text-lg" : "text-sm";
  return (
    <span
      className={`inline-flex items-center gap-0.5 text-amber-500 drop-shadow-sm ${cls}`}
      aria-label={`${n} / 5`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i}>{i < n ? "★" : "☆"}</span>
      ))}
    </span>
  );
}
