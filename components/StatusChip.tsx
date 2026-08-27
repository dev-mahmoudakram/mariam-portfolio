const PALETTE: Record<string, string> = {
  "Client-facing": "gradient-cta text-white",
  Content: "bg-brand-700 text-white",
  Production: "bg-brand-100 text-brand-900",
  Community: "bg-brand-50 text-brand-800 border border-brand-200",
};

const DEFAULT_STYLE = "bg-surface text-ink-soft border border-line";

export function StatusChip({ label }: { label: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 font-mono text-[0.6875rem] font-medium uppercase tracking-wide ${
        PALETTE[label] ?? DEFAULT_STYLE
      }`}
    >
      {label}
    </span>
  );
}
