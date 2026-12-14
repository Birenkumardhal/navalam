import Image from "@/components/ui/Image";
import Link from "@/components/ui/Link";
import { useEffect, useRef, useState } from "react";
import { useSiteSettings } from "@/lib/siteSettings";

// Shown until an admin adds slides under Admin → Settings → Hero slider.
const fallbackSlides = [
  { type: "image", src: "/images/hero/banner.jpg", alt: "Volunteers distributing food in the community" },
  { type: "image", src: "/images/hero/banner-1.jpg", alt: "Students learning together in a classroom" },
  { type: "image", src: "/images/hero/banner-2.jpg", alt: "Volunteers preparing fresh produce for distribution" },
  { type: "image", src: "/images/hero/banner-3.jpg", alt: "Volunteers working together in the community" },
];

const FADE_MS = 1000;
const IMAGE_MS = 4000;
const VIDEO_MAX_MS = 30000;

function HeroVideo({ slide, active, onEnded }) {
  const ref = useRef(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (active) {
      video.currentTime = 0;
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [active]);
  return (
    <video
      ref={ref}
      src={slide.src}
      poster={slide.poster || undefined}
      muted
      playsInline
      preload={active ? "auto" : "metadata"}
      aria-label={slide.alt || undefined}
      onEnded={onEnded}
      className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity ease-in-out ${active ? "opacity-100" : "opacity-0"}`}
      style={{ transitionDuration: `${FADE_MS}ms` }}
    />
  );
}

export function Hero() {
  const settings = useSiteSettings();
  const slides = settings.heroSlides?.length ? settings.heroSlides : fallbackSlides;
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const paused = useRef(false);
  const safeActive = active < slides.length ? active : 0;
  const currentType = slides[safeActive]?.type;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(media.matches);
    const timer = window.setTimeout(() => setReady(true), 500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (reduceMotion || slides.length < 2) return undefined;
    let timer;
    const tick = () => {
      if (paused.current || document.hidden) {
        timer = window.setTimeout(tick, 1000);
        return;
      }
      setActive((index) => (index + 1) % slides.length);
    };
    timer = window.setTimeout(tick, currentType === "video" ? VIDEO_MAX_MS : IMAGE_MS);
    return () => window.clearTimeout(timer);
  }, [safeActive, currentType, reduceMotion, slides.length]);

  const next = () => setActive((index) => (index + 1) % slides.length);

  return (
    <section className="bg-white">
      <div
        className="relative h-[clamp(460px,62vw,600px)] overflow-hidden"
        onMouseEnter={() => {
          paused.current = true;
        }}
        onMouseLeave={() => {
          paused.current = false;
        }}
      >
        <div className="absolute inset-0 bg-[#243028]">
          {slides.map((slide, index) => {
            if (!ready && index !== 0) return null;
            const isActive = index === safeActive;
            if (slide.type === "video") {
              return <HeroVideo key={`${slide.src}-${index}`} slide={slide} active={isActive} onEnded={next} />;
            }
            return (
              <Image
                key={`${slide.src}-${index}`}
                src={slide.src}
                alt={isActive ? slide.alt || "" : ""}
                fill
                priority={index === 0}
                sizes="100vw"
                className={`object-cover object-center ${reduceMotion ? "" : "transition-opacity ease-in-out"} ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
                style={reduceMotion ? undefined : { transitionDuration: `${FADE_MS}ms` }}
              />
            );
          })}
        </div>
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.42)_0%,rgba(0,0,0,0.18)_46%,rgba(0,0,0,0.45)_100%)]"
          aria-hidden
        />
        <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col items-center justify-end px-5 pb-10 text-center sm:px-6 sm:pb-12">
          <h1 className="max-w-[21ch] font-[family-name:var(--font-poppins)] text-[35px] font-semibold leading-[1.2] text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.45)] sm:text-[35px] lg:text-[65px]">
            Support <span className="humanity-text text-green">Humanity</span>, Spread Kindness Today
          </h1>
          <p className="mt-3 max-w-xl font-[family-name:var(--font-poppins)] text-sm text-white/95 sm:text-base lg:text-lg">
            Your small act of kindness can bring dignity to those who need it most.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/donate"
              className="gradient-orange inline-flex h-11 items-center justify-center rounded-full px-6 font-[family-name:var(--font-lato)] text-sm text-white sm:h-11 sm:px-8 sm:text-base"
            >
              Donate Now
            </Link>
            <Link
              href="/get-involved"
              className="inline-flex h-11 items-center justify-center rounded-full border-2 border-white/90 bg-white/10 px-6 font-[family-name:var(--font-lato)] text-sm text-white backdrop-blur-sm transition-all duration-300 hover:border-[#f7b70d] hover:bg-[linear-gradient(90deg,#f18405_1%,#f7b70d_98%)] sm:h-11 sm:px-8 sm:text-base"
            >
              Join Now
            </Link>
          </div>
          {slides.length > 1 ? (
            <div className="mt-5 flex items-center gap-1.5" role="tablist" aria-label="Hero slides">
              {slides.map((slide, index) => (
                <button
                  key={`${slide.src}-${index}`}
                  type="button"
                  role="tab"
                  aria-selected={index === safeActive}
                  aria-label={`Show slide ${index + 1}`}
                  onClick={() => {
                    setReady(true);
                    setActive(index);
                  }}
                  className={`h-2 rounded-full transition-all ${
                    index === safeActive ? "w-6 bg-white" : "w-2 bg-white/65 hover:bg-white"
                  }`}
                />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
