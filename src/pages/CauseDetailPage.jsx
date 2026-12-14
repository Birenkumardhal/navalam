import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { PageLoader } from "@/components/ui/Loader";
import { useParams } from "react-router-dom";
import Image from "@/components/ui/Image";
import Link from "@/components/ui/Link";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { useLightbox } from "@/components/ui/Lightbox";
import { causeGroups } from "@/lib/causeGroups";

export const pageMeta = {
  title: "Our Causes | Navalam Foundation",
  description: "Support a Navalam Foundation cause.",
};

export default function CauseDetailPage() {
  const { slug } = useParams();
  const [cause, setCause] = useState(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    setCause(null);
    setMissing(false);
    api(`/api/causes/${slug}`)
      .then((data) => {
        setCause(data.cause);
        document.title = `${data.cause.title} | Navalam Foundation`;
      })
      .catch(() => setMissing(true));
  }, [slug]);

  const gallery = (cause?.gallery || []).map((src, index) => ({ src, alt: `${cause.title} photo ${index + 1}` }));
  const [openImage, lightbox] = useLightbox(gallery);
  const group = causeGroups.find((item) => item.slug === cause?.slug);
  const progress = cause?.goalAmount ? Math.min(100, Math.round((cause.raisedAmount / cause.goalAmount) * 100)) : 0;

  return (
    <main className="overflow-x-hidden bg-[#fafafa]">
      <article className="mx-auto max-w-[980px] px-6 py-12 sm:px-8 lg:py-16">
        {!cause && !missing ? <PageLoader label="Loading cause…" /> : null}
        {missing ? <h1 className="font-[family-name:var(--font-poppins)] text-4xl">This cause is not available.</h1> : null}
        {cause ? (
          <>
            {cause.image ? (
              <div className="relative h-64 overflow-hidden rounded-[28px] sm:h-96">
                <Image src={cause.image} alt="" fill className="object-cover" />
              </div>
            ) : null}
            <h1 className="mt-8 font-[family-name:var(--font-poppins)] text-4xl leading-tight text-[#232222] lg:text-5xl">{cause.title}</h1>
            <p className="mt-4 text-lg leading-8 text-[#555]">{cause.summary}</p>
            {cause.showProgress && cause.goalAmount > 0 ? (
              <div className="mt-6 rounded-2xl bg-white p-5 shadow-[0_8px_24px_rgba(0,0,0,0.04)]">
                <div className="h-2 overflow-hidden rounded-full bg-[#ececec]">
                  <div className="h-full bg-[#80b230]" style={{ width: `${progress}%` }} />
                </div>
                <p className="mt-3 text-sm text-[#667085]">₹{cause.raisedAmount.toLocaleString("en-IN")} raised of ₹{cause.goalAmount.toLocaleString("en-IN")} · {progress}%</p>
              </div>
            ) : null}
            <div className="mt-6 space-y-4 leading-8 text-[#3f3f3f]">
              {cause.description.split(/\n\n+/).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {gallery.length ? (
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {gallery.map((image, index) => (
                  <button key={image.src} type="button" onClick={() => openImage(index)} aria-label={`View larger: ${image.alt}`} className="cursor-zoom-in overflow-hidden rounded-2xl">
                    <img src={image.src} alt={image.alt} className="h-32 w-full object-cover transition hover:scale-105" />
                  </button>
                ))}
              </div>
            ) : null}
            {lightbox}
            {group ? (
              <div className="mt-8">
                <h2 className="font-[family-name:var(--font-poppins)] text-xl text-[#232222]">Programmes in this cause</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.programs.map((program) => (
                    <li key={program.href}>
                      <Link href={program.href} className="inline-flex rounded-full bg-[rgba(128,178,48,0.12)] px-3 py-1.5 text-sm text-[#3f6212] hover:bg-[rgba(128,178,48,0.22)]">{program.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            <Link href={`/donate/one-time?cause=${cause.slug}`} className="mt-8 gradient-orange inline-flex h-11 items-center rounded-full px-6 text-sm text-white">
              Donate to This Cause
            </Link>
          </>
        ) : null}
      </article>
      <NewsletterSection />
    </main>
  );
}
