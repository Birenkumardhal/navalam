// Branded loading indicators for the public site. Every loader is paired with a timeout
// in lib/api.js, so it is replaced by content or a message instead of spinning forever.

const sizes = {
  sm: "h-5 w-5 border-2",
  md: "h-10 w-10 border-[3px]",
  lg: "h-14 w-14 border-4",
};

export function Spinner({ size = "md", className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={`nvf-spinner inline-block shrink-0 rounded-full border-[rgba(128,178,48,0.2)] border-t-green border-r-orange ${sizes[size] || sizes.md} ${className}`}
    />
  );
}

/** A centred spinner with a short label, announced to screen readers. */
export function Loader({ label = "Loading…", size = "md", className = "" }) {
  return (
    <div role="status" aria-live="polite" className={`flex flex-col items-center justify-center gap-3 py-10 text-center ${className}`}>
      <Spinner size={size} />
      <span className="font-[family-name:var(--font-poppins)] text-sm text-[#7a7a7a]">{label}</span>
    </div>
  );
}

/** Full-height loader for pages that cannot show anything until their data arrives. */
export function PageLoader({ label = "Loading…" }) {
  return (
    <div className="grid min-h-[50vh] place-items-center">
      <Loader label={label} size="lg" />
    </div>
  );
}

/** Covers a list while the next page loads, keeping the old cards in place so the layout does not jump. */
export function LoadingOverlay({ active, label = "Loading…" }) {
  if (!active) return null;
  return (
    <div className="nvf-fade-in absolute inset-0 z-10 grid place-items-center rounded-[24px] bg-white/60 backdrop-blur-[2px]">
      <Loader label={label} />
    </div>
  );
}

/** Grey placeholder cards shown on first load. */
export function SkeletonCards({ count = 4, className = "" }) {
  return (
    <div className={className} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="flex flex-col rounded-[24px] bg-white p-3 shadow-[0px_8px_24px_rgba(0,0,0,0.04)]">
          <div className="nvf-shimmer h-44 rounded-[18px]" />
          <div className="nvf-shimmer mx-2 mt-4 h-5 w-3/4 rounded-full" />
          <div className="nvf-shimmer mx-2 mt-3 h-4 rounded-full" />
          <div className="nvf-shimmer mx-2 mt-2 h-4 w-5/6 rounded-full" />
          <div className="nvf-shimmer mx-2 mb-2 mt-5 h-11 w-36 rounded-full" />
        </div>
      ))}
    </div>
  );
}

/** Small "button is working" state: spinner plus text. */
export function ButtonSpinner({ children }) {
  return (
    <span className="inline-flex items-center gap-2">
      <Spinner size="sm" className="border-white/30 border-t-white border-r-white" />
      {children}
    </span>
  );
}
