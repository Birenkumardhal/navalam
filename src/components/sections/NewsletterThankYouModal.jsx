import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

export function NewsletterThankYouModal({ open, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.activeElement;
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="newsletter-modal-overlay fixed inset-0 z-[80] flex items-center justify-center bg-black/45 px-4 py-8"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="newsletter-thanks-title"
        className="newsletter-modal-card w-full max-w-[420px] rounded-[28px] bg-white px-8 py-10 text-center shadow-[0_24px_70px_rgba(20,32,23,0.22)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="newsletter-check mx-auto grid h-[84px] w-[84px] place-items-center rounded-full bg-[#80b230]/12">
          <svg viewBox="0 0 52 52" className="h-12 w-12" aria-hidden="true">
            <circle className="newsletter-check-circle" cx="26" cy="26" r="23" fill="none" stroke="#80b230" strokeWidth="2.5" />
            <path className="newsletter-check-mark" d="M15 27.5 22.5 35 37 18" fill="none" stroke="#80b230" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 id="newsletter-thanks-title" className="mt-6 font-[family-name:var(--font-poppins)] text-[32px] leading-tight text-[#232222]">
          Thank you
        </h2>
        <p className="mt-3 font-[family-name:var(--font-poppins)] text-[15px] font-light leading-7 text-[#555]">
          You're subscribed. We'll send Navalam news and program updates to your inbox.
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="gradient-orange mt-8 inline-flex h-11 cursor-pointer items-center justify-center rounded-full px-8 font-[family-name:var(--font-lato)] text-sm text-white"
        >
          Close
        </button>
      </div>
    </div>,
    document.body,
  );
}
