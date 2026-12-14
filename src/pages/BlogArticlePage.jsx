import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { PageLoader } from "@/components/ui/Loader";
import { useParams } from "react-router-dom";
import Image from "@/components/ui/Image";
import Link from "@/components/ui/Link";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { VideoEmbed } from "@/components/ui/VideoEmbed";

function ArrowIcon({ direction }) {
  const points = direction === "next" ? "M9 6 L15 12 L9 18" : "M15 6 L9 12 L15 18";
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
      <path d={points} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BlogNavLink({ label, post, direction }) {
  const isNext = direction === "next";
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`group flex min-w-0 items-center gap-3 rounded-2xl border border-[#e6e6e6] bg-white px-4 py-3 shadow-[0px_4px_3px_rgba(16,24,40,0.03)] transition hover:border-[#80b230] hover:shadow-[0px_12px_8px_rgba(16,24,40,0.08)] sm:px-5 ${
        isNext ? "flex-row-reverse text-right sm:col-start-2" : ""
      }`}
    >
      <span className="gradient-orange inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white transition-opacity group-hover:opacity-90">
        <ArrowIcon direction={direction} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-[family-name:var(--font-lato)] text-xs font-semibold uppercase tracking-wide text-[#80b230]">
          {label}
        </span>
        <span className="mt-1 line-clamp-2 font-[family-name:var(--font-poppins)] text-sm leading-5 text-[#232222] transition-colors group-hover:text-[#80b230] sm:text-base">
          {post.title}
        </span>
      </span>
    </Link>
  );
}

export const pageMeta = {
  title: "Blog | Navalam Foundation",
  description: "Stories and updates from Navalam Foundation.",
};

export default function BlogArticlePage() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [neighbors, setNeighbors] = useState({ previous: null, next: null });
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setPost(null);
    setNeighbors({ previous: null, next: null });
    setMissing(false);
    api(`/api/posts/${slug}`, { signal: controller.signal })
      .then((data) => {
        setPost(data.post);
        setNeighbors({ previous: data.previous || null, next: data.next || null });
        document.title = `${data.post.seoTitle || data.post.title} | Navalam Foundation`;
      })
      .catch((error) => {
        if (error.name !== "AbortError") setMissing(true);
      });
    return () => controller.abort();
  }, [slug]);

  return (
    <main className="overflow-x-hidden bg-white">
      <article className="mx-auto max-w-[860px] px-6 py-12 sm:px-8 lg:py-16">
        {!post && !missing ? <PageLoader label="Loading story…" /> : null}
        {missing ? <h1 className="font-[family-name:var(--font-poppins)] text-4xl">This story is not available.</h1> : null}
        {post ? (
          <>
            <p className="text-sm font-semibold uppercase tracking-wide text-[#80b230]">{post.category}</p>
            <h1 className="mt-3 font-[family-name:var(--font-poppins)] text-4xl leading-tight text-[#232222] lg:text-5xl">{post.title}</h1>
            <p className="mt-3 text-sm text-[#667085]">{post.author}</p>
            {post.videoUrl ? (
              <VideoEmbed url={post.videoUrl} title={post.title} poster={post.image} className="mt-8" />
            ) : post.image ? (
              <div className="relative mt-8 h-64 overflow-hidden rounded-3xl sm:h-80">
                <Image src={post.image} alt="" fill className="object-cover" />
              </div>
            ) : null}
            <div className="mt-8 space-y-4 text-[16px] leading-8 text-[#3f3f3f]">
              {post.content.split(/\n\n+/).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {neighbors.previous || neighbors.next ? (
              <nav className="mt-12 grid gap-4 border-t border-black/10 pt-8 sm:grid-cols-2" aria-label="More blog posts">
                {neighbors.previous ? <BlogNavLink label="Previous Blog" post={neighbors.previous} direction="previous" /> : null}
                {neighbors.next ? <BlogNavLink label="Next Blog" post={neighbors.next} direction="next" /> : null}
              </nav>
            ) : null}
          </>
        ) : null}
      </article>
      <NewsletterSection />
    </main>
  );
}
