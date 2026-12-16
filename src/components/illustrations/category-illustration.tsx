type IllustrationKey = "rainbow" | "puzzle" | "plush" | "rocket" | "palette" | "kite";

/**
 * Compact decorative vector illustrations for category cards (signature Playful Illustrated accent).
 * Kept small and crisp so SVG rasterisation has negligible main-thread cost.
 */
export function CategoryIllustration({
  kind = "rainbow",
  className = "size-12",
}: {
  kind?: IllustrationKey;
  className?: string;
}) {
  switch (kind) {
    case "rainbow":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none">
          <path d="M10 46a22 22 0 0 1 44 0" stroke="#ef4444" strokeWidth="6" strokeLinecap="round" />
          <path d="M16 46a16 16 0 0 1 32 0" stroke="#f59e0b" strokeWidth="6" strokeLinecap="round" />
          <path d="M22 46a10 10 0 0 1 20 0" stroke="#10b981" strokeWidth="6" strokeLinecap="round" />
          <circle cx="14" cy="48" r="5" fill="#fff" stroke="#cbd5e1" strokeWidth="2" />
          <circle cx="50" cy="48" r="5" fill="#fff" stroke="#cbd5e1" strokeWidth="2" />
        </svg>
      );
    case "puzzle":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none">
          <rect x="10" y="14" width="20" height="20" rx="4" fill="#3b82f6" />
          <rect x="30" y="14" width="20" height="20" rx="4" fill="#f59e0b" />
          <rect x="10" y="34" width="20" height="20" rx="4" fill="#10b981" />
          <rect x="34" y="34" width="18" height="18" rx="4" fill="#ec4899" transform="rotate(8 43 43)" />
          <circle cx="30" cy="24" r="5" fill="#f59e0b" />
          <circle cx="20" cy="34" r="5" fill="#3b82f6" />
        </svg>
      );
    case "plush":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none">
          <circle cx="18" cy="20" r="8" fill="#f97316" />
          <circle cx="46" cy="20" r="8" fill="#f97316" />
          <circle cx="18" cy="20" r="4" fill="#fed7aa" />
          <circle cx="46" cy="20" r="4" fill="#fed7aa" />
          <circle cx="32" cy="34" r="18" fill="#fb923c" />
          <ellipse cx="32" cy="40" rx="9" ry="7" fill="#ffedd5" />
          <circle cx="26" cy="30" r="2.5" fill="#1e293b" />
          <circle cx="38" cy="30" r="2.5" fill="#1e293b" />
          <ellipse cx="32" cy="37" rx="3" ry="2" fill="#1e293b" />
        </svg>
      );
    case "rocket":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none">
          <path d="M32 8c10 8 14 20 12 32H20c-2-12 2-24 12-32Z" fill="#6366f1" />
          <circle cx="32" cy="26" r="6" fill="#e0f2fe" stroke="#fff" strokeWidth="2.5" />
          <path d="M20 32l-8 10h8V32Zm24 0l8 10h-8V32Z" fill="#ec4899" />
          <path d="M26 42h12l-6 12-6-12Z" fill="#f59e0b" />
        </svg>
      );
    case "palette":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none">
          <path
            d="M32 10c13 0 22 9 22 20 0 7-5 10-10 10-3 0-4 2-4 5 0 4-3 7-8 7-12 0-22-9-22-21S19 10 32 10Z"
            fill="#fde68a"
            stroke="#f59e0b"
            strokeWidth="2.5"
          />
          <circle cx="22" cy="26" r="4" fill="#ef4444" />
          <circle cx="32" cy="20" r="4" fill="#3b82f6" />
          <circle cx="42" cy="26" r="4" fill="#10b981" />
          <circle cx="23" cy="37" r="4" fill="#a855f7" />
        </svg>
      );
    case "kite":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none">
          <path d="M32 8L50 26L32 46L14 26L32 8Z" fill="#14b8a6" />
          <path d="M32 8L50 26L32 26V8Z" fill="#f59e0b" />
          <path d="M32 26L14 26L32 46V26Z" fill="#ec4899" />
          <path d="M32 46c2 5-3 7 1 11" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
  }
}
