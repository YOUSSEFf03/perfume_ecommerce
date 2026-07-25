export function SparkleDivider({
  className,
  tone = "gold",
}: {
  className?: string;
  tone?: "gold" | "ivory";
}) {
  const lineColor = tone === "gold" ? "var(--gold)" : "var(--ivory)";
  return (
    <div className={`flex items-center justify-center gap-3 ${className ?? ""}`}>
      <span
        className="h-px w-10 sm:w-16"
        style={{ background: `linear-gradient(to right, transparent, ${lineColor})` }}
      />
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
        <path
          d="M7 0 C7 4 8 6 10.5 7 C8 8 7 10 7 14 C7 10 6 8 3.5 7 C6 6 7 4 7 0 Z"
          fill={lineColor}
        />
      </svg>
      <span
        className="h-px w-10 sm:w-16"
        style={{ background: `linear-gradient(to left, transparent, ${lineColor})` }}
      />
    </div>
  );
}
