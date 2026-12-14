import { useEffect, useRef, useState } from "react";
import { LoadingOverlay } from "@/components/ui/Loader";
import { api } from "@/lib/api";
import { Pager } from "@/components/ui/Pager";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { AboutContainer } from "@/components/sections/about/AboutContainer";
import { BlogPostCard, } from "@/components/sections/blog/BlogPostCard";
const blogPosts = [
    {
        category: "Food",
        title: "Food Distribution Drive",
        description: "Household ration kits of grain, pulses, and oil for families facing a lean week, packed and recorded with local partners.",
        image: "/images/blog/card-1.png",
        avatar: "/images/blog/avatar-1.png",
        author: "Navalam Team",
        date: "12 June 2026",
        href: "/programs/food-distribution-drive",
    },
    {
        category: "Child care",
        title: "Child Welfare and Care",
        description: "Check-ins, meals, and a trusted adult for children whose homes are under strain, linked to school and health when needed.",
        image: "/images/blog/card-2.png",
        avatar: "/images/blog/avatar-2.png",
        author: "Navalam Team",
        date: "28 May 2026",
        href: "/programs/child-welfare-care",
    },
    {
        category: "Community",
        title: "Community Support Programs",
        description: "Food, school kits, and a neighbor to call when a household needs help this week, before a longer project can start.",
        image: "/images/blog/card-3.png",
        avatar: "/images/blog/avatar-3.png",
        author: "Navalam Team",
        date: "14 May 2026",
        href: "/programs/community-support",
    },
    {
        category: "Health",
        title: "Healthcare Assistance",
        description: "Medicines, clinic referrals, and follow-up for families who are already ill and cannot cover the next step of treatment.",
        image: "/images/blog/card-4.png",
        avatar: "/images/blog/avatar-4.png",
        author: "Navalam Team",
        date: "30 April 2026",
        href: "/programs/healthcare-assistance",
    },
    {
        category: "Education",
        title: "Education for All",
        description: "Enrollment help and a place to study for children who left school because of fees, distance, or work at home.",
        image: "/images/blog/card-5.png",
        avatar: "/images/blog/avatar-5.png",
        author: "Navalam Team",
        date: "16 April 2026",
        href: "/programs/education-for-all",
    },
    {
        category: "Women",
        title: "Women Empowerment Initiative",
        description: "Small groups where women learn a usable skill, practice savings, and stay long enough to lead the next circle.",
        image: "/images/blog/card-6.png",
        avatar: "/images/blog/avatar-6.png",
        author: "Navalam Team",
        date: "2 April 2026",
        href: "/programs/women-empowerment",
    },
];
const PAGE_SIZES = [6, 9, 12, 24];

export function BlogPage() {
    const [posts, setPosts] = useState(blogPosts);
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(PAGE_SIZES[1]);
    const [pagination, setPagination] = useState(null);
    const [loading, setLoading] = useState(true);
    const listTop = useRef(null);
    useEffect(() => {
        const controller = new AbortController();
        setLoading(true);
        api(`/api/posts?page=${page}&limit=${pageSize}`, { signal: controller.signal, timeout: 30000 })
            .then((data) => {
                if (!data.posts?.length) return;
                setPagination(data.pagination);
                setPosts(data.posts.map((post) => ({
                    category: post.category,
                    title: post.title,
                    description: post.excerpt,
                    image: post.image || "/images/blog/card-1.png",
                    avatar: "/images/blog/avatar-1.png",
                    author: post.author,
                    date: post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "",
                    href: `/blog/${post.slug}`,
                })));
            })
            .catch(() => {})
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false);
            });
        return () => controller.abort();
    }, [page, pageSize]);
    const changePageSize = (size) => {
        setPageSize(size);
        setPage(1);
    };
    const goToPage = (next) => {
        setPage(next);
        listTop.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    return (<main className="overflow-x-hidden bg-[#fffdfd]">

      <section className="pb-12 pt-8 lg:pb-16 lg:pt-12">
        <AboutContainer>
          <div className="text-center">
            <h1 className="font-[family-name:var(--font-poppins)] text-[32px] leading-[1.1] text-[#232222] lg:text-[60px] lg:leading-[61px]">
              <span>Our </span>
              <span className="font-medium text-green">Blog</span>
            </h1>
            <div className="mx-auto mt-6 max-w-[805px] font-[family-name:var(--font-poppins)] text-[16px] font-light leading-[26px] text-[#5f5f5f] lg:text-[17px]">
              <p>
                Updates and reflections on education, healthcare, nutrition, livelihoods, environmental action, and community development.
              </p>
              <p>Read verified stories, programme updates, and practical information from Navalam Foundation.</p>
            </div>
          </div>

          <div ref={listTop} className="mx-auto mt-12 max-w-[1200px] scroll-mt-24 space-y-8 lg:mt-[65px] lg:space-y-[38px]">
            <div className="flex justify-end">
              <label className="flex items-center gap-2 font-[family-name:var(--font-poppins)] text-[14px] text-[#909090]">
                Posts per page
                <select
                  value={pageSize}
                  onChange={(event) => changePageSize(Number(event.target.value))}
                  className="h-10 rounded-full border border-[#d9d9d9] bg-white px-4 text-[14px] text-[#232222] outline-none focus:border-green"
                >
                  {PAGE_SIZES.map((size) => (<option key={size} value={size}>{size}</option>))}
                </select>
              </label>
            </div>
            <div className="relative space-y-8 lg:space-y-[38px]" aria-busy={loading}>
            <LoadingOverlay active={loading} label="Loading stories…"/>
            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3 xl:gap-8">
              {posts.slice(0, 3).map((post) => (<BlogPostCard key={post.title} {...post}/>))}
            </div>
            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3 xl:gap-8">
              {posts.slice(3).map((post) => (<BlogPostCard key={post.title} {...post}/>))}
            </div>
            </div>
            <Pager pagination={pagination} onPage={goToPage} className="pt-4"/>
          </div>
        </AboutContainer>
      </section>

      <NewsletterSection />
    </main>);
}
