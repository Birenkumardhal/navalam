import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Accessible image viewer: larger image, caption, close, previous/next,
 * keyboard (Esc, ←, →) and swipe on touch screens.
 */
export function Lightbox({ images, index, onClose, onIndex }) {
  const closeRef = useRef(null);
  const touchX = useRef(null);
  const count = images.length;
  const image = images[index];

  const prev = useCallback(() => onIndex((index - 1 + count) % count), [index, count, onIndex]);
  const next = useCallback(() => onIndex((index + 1) % count), [index, count, onIndex]);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      previousFocus?.focus?.();
    };
  }, []);

  useEffect(() => {
    function onKey(event) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft" && count > 1) prev();
      if (event.key === "ArrowRight" && count > 1) next();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, prev, next, count]);

  if (!image) return null;

  const navButton = "absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-2xl text-[#232222] shadow-lg transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 sm:p-8"
      onClick={onClose}
      onTouchStart={(event) => {
        touchX.current = event.touches[0].clientX;
      }}
      onTouchEnd={(event) => {
        if (touchX.current == null || count < 2) return;
        const delta = event.changedTouches[0].clientX - touchX.current;
        if (Math.abs(delta) > 50) (delta > 0 ? prev : next)();
        touchX.current = null;
      }}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close image viewer"
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-2xl leading-none text-[#232222] shadow-lg hover:bg-white"
      >
        ×
      </button>
      {count > 1 ? (
        <button type="button" aria-label="Previous image" onClick={(event) => { event.stopPropagation(); prev(); }} className={`${navButton} left-3 sm:left-6`}>
          ‹
        </button>
      ) : null}
      <figure className="flex max-h-full max-w-5xl flex-col items-center" onClick={(event) => event.stopPropagation()}>
        <img src={image.src} alt={image.alt || ""} className="max-h-[78vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl" />
        <figcaption className="mt-4 max-w-3xl text-center font-[family-name:var(--font-poppins)] text-[15px] leading-6 text-white">
          {image.caption || image.alt}
          {count > 1 ? <span className="ml-2 text-white/60">({index + 1} of {count})</span> : null}
        </figcaption>
      </figure>
      {count > 1 ? (
        <button type="button" aria-label="Next image" onClick={(event) => { event.stopPropagation(); next(); }} className={`${navButton} right-3 sm:right-6`}>
          ›
        </button>
      ) : null}
    </div>
  );
}

/** Small helper for pages: returns [openAt, lightboxElement]. */
export function useLightbox(images) {
  const [index, setIndex] = useState(null);
  const element = index === null ? null : (
    <Lightbox images={images} index={index} onIndex={setIndex} onClose={() => setIndex(null)} />
  );
  return [setIndex, element];
}
