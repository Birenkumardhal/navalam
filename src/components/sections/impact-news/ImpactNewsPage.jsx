import { useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";
import Image from "@/components/ui/Image";
import Link from "@/components/ui/Link";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { VideoEmbed } from "@/components/ui/VideoEmbed";

const tabs = [
  { key: "all", label: "All" },
  { key: "education", label: "Education", match: /educat|school|learn/i },
  { key: "health", label: "Health", match: /health|medic|care/i },
  { key: "nutrition", label: "Nutrition", match: /nutrit|food|meal/i },
  { key: "community", label: "Community", match: /communit|women|farm|environment|child|update/i },
  { key: "videos", label: "Videos" },
];

// Shown until stories are published from Admin → Blogs.
const fallbackPosts = [
  {
    id: "f1",
    title: "Supporting learning close to home",
    excerpt: "A look at how practical support can help children stay connected to education.",
    category: "Education",
    image: "/images/impact-news/featured-large.png",
    href: "/about/impact-news/providing-nutritious-food",
    date: "2026-06-03",
    featured: true,
  },
  {
    id: "f2",
    title: "Health guidance for families",
    excerpt: "Basic checks and referrals closer to home for families who find it hard to reach a clinic.",
    category: "Health",
    image: "/images/impact-news/list-thumb-2.png",
    href: "/about/impact-news/providing-nutritious-food",
    date: "2026-05-18",
  },
  {
    id: "f3",
    title: "Nutrition and food support",
    excerpt: "Working with local partners so children can access regular, nutritious meals.",
    category: "Nutrition",
    image: "/images/impact-news/list-thumb-1.png",
    href: "/about/impact-news/providing-nutritious-food",
    date: "2026-05-12",
  },
  {
    id: "f4",
    title: "Working with local communities",
    excerpt: "Residents help choose priorities so our work reflects local needs.",
    category: "Community",
    image: "/images/impact-news/list-thumb-3.png",
    href: "/about/impact-news/providing-nutritious-food",
    date: "2026-05-08",
  },
];

function formatDay(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(date);
}

function tabFor(post) {
  const text = `${post.category} ${post.title}`;
  const found = tabs.find((tab) => tab.match && tab.match.test(text));
  return found?.key || "community";
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" strokeLinecap="round" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CategoryChip({ children }) {
  return (
    <span className="rounded-full bg-[rgba(128,178,48,0.15)] px-3 py-0.5 font-[family-name:var(--font-lato)] text-xs font-bold text-[#3f6212]">
      {children}
    </span>
  );
}

function FeaturedStory({ post }) {
  return (
    <article className="grid overflow-hidden rounded-[24px] border border-black/10 bg-white shadow-[0_8px_24px_rgba(0,0,0,0.05)] sm:grid-cols-[1.15fr_1fr]">
      <div className="relative h-60 sm:h-auto sm:min-h-[300px]">
        <Image src={post.image} alt={post.title} fill className="object-cover" sizes="(max-width: 640px) 100vw, 520px" />
      </div>
      <div className="flex flex-col justify-center p-6 lg:p-7">
        <span className="w-fit rounded-full bg-[rgba(128,178,48,0.18)] px-3 py-1 font-[family-name:var(--font-lato)] text-xs font-bold text-[#3f6212]">
          Featured Story
        </span>
        <h2 className="mt-4 font-[family-name:var(--font-poppins)] text-[26px] font-semibold leading-[1.2] text-[#1f4d1a] lg:text-[30px]">
          {post.title}
        </h2>
        {post.excerpt ? (
          <p className="mt-3 font-[family-name:var(--font-poppins)] text-[15px] leading-6 text-[#3f3f3f]">{post.excerpt}</p>
        ) : null}
        {post.date ? (
          <p className="mt-4 flex items-center gap-2 text-sm text-[#525252]">
            <CalendarIcon />
            {formatDay(post.date)}
          </p>
        ) : null}
        <Link
          href={post.href}
          className="gradient-orange mt-5 inline-flex h-11 w-fit items-center justify-center rounded-full px-7 font-[family-name:var(--font-lato)] text-base text-white"
        >
          Read Story
        </Link>
      </div>
    </article>
  );
}

function VideoCard({ post }) {
  const [playing, setPlaying] = useState(false);
  return (
    <article className="flex flex-col overflow-hidden rounded-[24px] border border-black/10 bg-white shadow-[0_8px_24px_rgba(0,0,0,0.05)]">
      {playing ? (
        <VideoEmbed url={post.videoUrl} title={post.title} poster={post.image} autoPlay className="!rounded-none" />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group relative block aspect-video w-full overflow-hidden bg-black"
          aria-label={`Play video: ${post.title}`}
        >
          {post.image ? <Image src={post.image} alt="" fill className="object-cover opacity-90 transition group-hover:opacity-100" sizes="520px" /> : null}
          <span className="absolute left-4 top-4 rounded-full bg-[rgba(220,240,190,0.95)] px-3 py-1 font-[family-name:var(--font-lato)] text-xs font-bold text-[#3f6212]">
            Video
          </span>
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-black/30 text-white transition group-hover:scale-105">
            <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor" aria-hidden>
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
      <div className="flex flex-1 flex-col justify-between gap-3 p-5">
        <h2 className="font-[family-name:var(--font-poppins)] text-xl font-semibold leading-snug text-[#1f4d1a]">{post.title}</h2>
        <div className="flex flex-wrap items-center justify-between gap-3">
          {post.videoDuration ? (
            <span className="flex items-center gap-2 text-sm text-[#525252]">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                <rect x="3" y="6" width="13" height="12" rx="2" />
                <path d="m16 10 5-3v10l-5-3" strokeLinejoin="round" />
              </svg>
              {post.videoDuration}
            </span>
          ) : <span />}
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="gradient-orange inline-flex h-11 items-center justify-center rounded-full px-6 font-[family-name:var(--font-lato)] text-base text-white"
          >
            Watch Video
          </button>
        </div>
      </div>
    </article>
  );
}

function UpdateCard({ post }) {
  const label = tabs.find((tab) => tab.key === tabFor(post))?.label || post.category;
  return (
    <article className="flex flex-col overflow-hidden rounded-[20px] border border-black/10 bg-white shadow-[0_6px_18px_rgba(0,0,0,0.04)] transition hover:-translate-y-1">
      <Link href={post.href} className="relative block h-44">
        <Image src={post.image} alt={post.title} fill className="object-cover" sizes="(max-width: 640px) 100vw, 340px" />
        {post.videoUrl ? (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-bold text-[#3f6212]">Video</span>
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-[family-name:var(--font-poppins)] text-lg font-semibold leading-snug text-[#1f2a1c]">
          <Link href={post.href} className="hover:text-green">{post.title}</Link>
        </h3>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-[#525252]">
          <CategoryChip>{label}</CategoryChip>
          {post.date ? (
            <span className="flex items-center gap-1.5">
              <CalendarIcon />
              {formatDay(post.date)}
            </span>
          ) : null}
        </div>
        <Link href={post.href} className="mt-auto inline-flex items-center gap-2 pt-4 font-[family-name:var(--font-lato)] text-base font-bold text-orange hover:opacity-80">
          Read More
          <ArrowRight />
        </Link>
      </div>
    </article>
  );
}

export function ImpactNewsPage() {
  const [posts, setPosts] = useState(fallbackPosts);
  const [tab, setTab] = useState("all");

  useEffect(() => {
    const controller = new AbortController();
    api("/api/posts?limit=50", { signal: controller.signal, timeout: 30000 })
      .then((data) => {
        if (!data?.posts?.length) return;
        setPosts(data.posts.map((post) => ({
          id: post.id,
          title: post.title.replace(/\s*&\s*/g, " and "),
          excerpt: post.excerpt,
          category: post.category,
          image: post.image || "/images/blog.jpg",
          href: `/blog/${post.slug}`,
          date: post.publishedAt || post.createdAt,
          featured: post.featured,
          videoUrl: post.videoUrl,
          videoDuration: post.videoDuration,
        })));
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const stories = posts.filter((post) => !post.videoUrl);
  const videos = posts.filter((post) => post.videoUrl);
  const featured = stories.find((post) => post.featured) || stories[0] || null;
  const video = videos.find((post) => post.featured) || videos[0] || null;

  const updates = useMemo(() => {
    if (tab === "videos") return videos;
    const pool = posts.filter((post) => post.id !== featured?.id && post.id !== video?.id);
    const list = tab === "all" ? pool : posts.filter((post) => !post.videoUrl && tabFor(post) === tab);
    return list;
  }, [posts, videos, tab, featured, video]);

  const shown = updates.slice(0, tab === "all" ? 4 : 8);

  return (
    <main className="overflow-x-hidden bg-[#fbfcf8]">
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#eef6e4_0%,#f6faef_100%)]">
        <svg viewBox="0 0 400 200" className="pointer-events-none absolute bottom-0 right-0 hidden h-[200px] w-[420px] text-[#cfe6b0] md:block" aria-hidden>
          <path d="M0 200C80 120 200 90 400 110V200Z" fill="currentColor" opacity="0.55" />
          <path d="M300 160c10-40 40-70 80-80-10 40-40 70-80 80Zm-10-30c-30-20-40-50-35-80 30 15 45 45 35 80Z" fill="#80b230" opacity="0.6" />
        </svg>
        <div className="relative mx-auto max-w-[1400px] px-5 py-10 sm:px-6 lg:px-8 lg:py-14">
          <h1 className="font-[family-name:var(--font-poppins)] text-[38px] font-bold leading-tight text-[#1f4d1a] lg:text-[56px]">
            Impact and News
          </h1>
          <p className="mt-2 font-[family-name:var(--font-poppins)] text-[22px] font-medium text-green lg:text-[28px]">
            Stories of Community Care
          </p>
          <p className="mt-3 max-w-2xl font-[family-name:var(--font-poppins)] text-[16px] leading-7 text-[#3f3f3f] lg:text-lg">
            Updates from Navalam Foundation about our programmes, partnerships, and the people and communities we serve.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {["Programme Updates", "Community Stories"].map((label) => (
              <span key={label} className="rounded-full border border-green/40 bg-white px-4 py-2 font-[family-name:var(--font-lato)] text-sm font-semibold text-[#3f6212]">
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 pt-6 sm:px-6 lg:px-8">
        <div role="tablist" aria-label="Filter stories" className="flex flex-wrap gap-3">
          {tabs.map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={tab === item.key}
              onClick={() => setTab(item.key)}
              className={`rounded-full border px-5 py-2 font-[family-name:var(--font-lato)] text-[15px] transition ${
                tab === item.key
                  ? "border-[#2f6b1f] bg-[#2f6b1f] font-bold text-white"
                  : "border-green/50 bg-white text-[#232222] hover:border-green"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === "all" && (featured || video) ? (
          <div className={`mt-6 grid gap-6 ${featured && video ? "lg:grid-cols-[1.45fr_1fr]" : ""}`}>
            {featured ? <FeaturedStory post={featured} /> : null}
            {video ? <VideoCard post={video} /> : null}
          </div>
        ) : null}
      </section>

      <section className="mx-auto max-w-[1400px] px-5 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-[family-name:var(--font-poppins)] text-[28px] font-bold text-[#1f4d1a] lg:text-[36px]">
            {tab === "videos" ? "Videos" : tab === "all" ? "Latest Updates" : `${tabs.find((item) => item.key === tab)?.label} Updates`}
          </h2>
          <Link
            href="/blog"
            className="inline-flex h-11 items-center justify-center rounded-full border-2 border-orange px-6 font-[family-name:var(--font-lato)] text-base font-bold text-orange transition hover:bg-orange hover:text-white"
          >
            View All Updates
          </Link>
        </div>
        {shown.length ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {shown.map((post) => (
              tab === "videos" ? <VideoCard key={post.id} post={post} /> : <UpdateCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="mt-6 rounded-2xl bg-white px-5 py-8 text-center font-[family-name:var(--font-poppins)] text-[#667085]">
            {tab === "videos" ? "Videos will appear here soon." : "New stories in this area will appear here soon."}
          </p>
        )}
      </section>

      <section className="mx-auto max-w-[1400px] px-5 pb-12 sm:px-6 lg:px-8">
        <div className="relative flex flex-col items-start justify-between gap-4 overflow-hidden rounded-[20px] bg-[#e5f1d4] px-6 py-6 sm:flex-row sm:items-center lg:px-12">
          <div className="flex items-center gap-5">
            <svg viewBox="0 0 64 64" className="hidden h-14 w-14 text-green sm:block" aria-hidden>
              <path d="M32 60V30" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              <path d="M32 34C20 34 12 26 12 14c12 0 20 8 20 20Zm0-6c0-12 8-20 20-20 0 12-8 20-20 20Z" fill="currentColor" />
            </svg>
            <h2 className="font-[family-name:var(--font-poppins)] text-[26px] font-bold text-[#1f4d1a] lg:text-[34px]">
              Stay connected
            </h2>
          </div>
          <Link
            href="#stay-connected"
            onClick={(event) => {
              const target = document.getElementById("stay-connected");
              if (!target) return;
              event.preventDefault();
              target.scrollIntoView({ behavior: "smooth", block: "start" });
              target.querySelector("input")?.focus({ preventScroll: true });
            }}
            className="gradient-orange inline-flex h-12 items-center justify-center rounded-full px-8 font-[family-name:var(--font-lato)] text-base font-bold text-white"
          >
            Get Updates
          </Link>
        </div>
      </section>

      <div id="stay-connected" className="scroll-mt-28">
        <NewsletterSection />
      </div>
    </main>
  );
}
