import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import Image from "@/components/ui/Image";
import Link from "@/components/ui/Link";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { causeGroups } from "@/lib/causeGroups";

const heroDescription =
  "Navalam Foundation works across education, healthcare, nutrition, environmental action, farmer support, women’s empowerment, and community development. We work with local communities and partners to shape practical initiatives around local needs.";

const causeLabels = ["Education", "Health", "Nutrition", "Farmers"];

function inr(amount) {
  return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
}

function CauseGroupCard({ group, cause }) {
  const showProgress = Boolean(cause?.showProgress && cause.goalAmount > 0);
  const percent = showProgress ? Math.min(100, Math.round((cause.raisedAmount / cause.goalAmount) * 100)) : 0;
  const title = cause?.title || group.title;
  return (
    <article className="flex w-full max-w-[560px] flex-col overflow-hidden rounded-[25px] bg-white p-[10px] shadow-[0px_4px_10px_0px_rgba(0,0,0,0.18)]">
      <Link href={`/causes/${group.slug}`} className="relative block aspect-[724/357] w-full overflow-hidden rounded-[22px]">
        <Image src={cause?.image || group.image} alt={title} fill className="object-cover transition duration-300 hover:scale-[1.02]" sizes="560px" />
      </Link>
      <div className="flex flex-1 flex-col px-5 pb-4 pt-5 lg:px-7">
        <h3 className="font-[family-name:var(--font-poppins)] text-[24px] font-normal leading-[30px] text-[#232222]">
          <Link href={`/causes/${group.slug}`} className="hover:text-green">{title}</Link>
        </h3>
        <p className="mt-2 font-[family-name:var(--font-poppins)] text-[15px] font-light leading-6 text-[#525252]">
          {cause?.summary || group.summary}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {group.programs.map((program) => (
            <li key={program.href}>
              <Link
                href={program.href}
                className="inline-flex rounded-full bg-[rgba(128,178,48,0.12)] px-3 py-1.5 font-[family-name:var(--font-lato)] text-sm text-[#3f6212] transition hover:bg-[rgba(128,178,48,0.22)]"
              >
                {program.label}
              </Link>
            </li>
          ))}
        </ul>
        {showProgress ? (
          <div className="mt-5">
            <div className="flex justify-between text-sm text-[#525252]">
              <span>Funding progress</span>
              <span className="font-semibold">{percent}% funded</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#ececec]">
              <div className="h-full bg-[#80b230]" style={{ width: `${percent}%` }} />
            </div>
            <p className="mt-2 text-sm text-[#667085]">{inr(cause.raisedAmount)} raised of {inr(cause.goalAmount)}</p>
          </div>
        ) : null}
        <div className="mt-auto pt-5">
          <Link
            href={`/donate/one-time?cause=${group.slug}`}
            className="gradient-orange inline-flex h-11 items-center justify-center rounded-full px-6 font-[family-name:var(--font-lato)] text-sm text-white sm:px-8 sm:text-base"
          >
            Donate to This Cause
          </Link>
        </div>
      </div>
    </article>
  );
}

export function ProgramsPage() {
  const [causes, setCauses] = useState([]);
  useEffect(() => {
    api("/api/causes?limit=50", { timeout: 30000 })
      .then((data) => {
        if (data?.causes?.length) setCauses(data.causes.filter((cause) => cause.status === "active"));
      })
      .catch(() => {});
  }, []);
  const bySlug = new Map(causes.map((cause) => [cause.slug, cause]));

  return (
    <main className="overflow-x-hidden bg-[#fafafa]">
      <section className="mx-auto max-w-[1400px] px-[27px] pb-16 pt-10 lg:px-[46px] lg:pb-[67px] lg:pt-[24px]">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,512px)_minmax(0,579px)] lg:justify-between lg:gap-x-[36px]">
          <div className="lg:pt-[54px]">
            <h1 className="font-[family-name:var(--font-poppins)] text-[32px] font-normal leading-[1.1] text-[#232222] lg:text-[50px] lg:leading-[61px]">
              Our <span className="font-light text-green">Causes</span>
            </h1>
            <p className="mt-4 font-[family-name:var(--font-poppins)] text-[20px] font-light leading-[26px] text-[#232222] lg:mt-6">
              Practical programmes for real community needs
            </p>
            <p className="mt-4 max-w-[512px] font-[family-name:var(--font-poppins)] text-[15px] font-light leading-[24px] text-[#6b6b6b] lg:mt-5">
              {heroDescription}
            </p>
            <div className="mt-8">
              <Link
                href="#program-list"
                className="gradient-orange inline-flex h-11 items-center justify-center rounded-full px-6 font-[family-name:var(--font-lato)] text-sm text-white sm:h-11 sm:px-8 sm:text-base"
              >
                Explore Our Causes
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[579px]">
            <div className="relative h-[256px] overflow-hidden rounded-[24px] sm:h-[296px] lg:h-[450px]">
              <Image
                src="/images/programs/environmental-initiatives.png"
                alt="Hands holding soil with seedlings"
                fill
                className="object-cover"
                sizes="724px"
                priority
              />
              <div className="absolute inset-0 bg-[rgba(0,0,0,0.2)]" />
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 rounded-[24px] bg-white px-5 py-4 shadow-[0px_4px_10px_0px_rgba(0,0,0,0.15)] lg:absolute lg:bottom-[24px] lg:left-[24px] lg:right-[24px] lg:mt-0">
              {causeLabels.map((label, index) => (
                <span key={label} className="inline-flex items-center gap-2 font-[family-name:var(--font-poppins)] text-[16px] font-medium text-[#514c4c]">
                  {index > 0 ? <span className="text-green" aria-hidden>·</span> : null}
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="program-list" className="mx-auto max-w-[1400px] scroll-mt-24 px-[27px] pb-16 lg:px-[46px] lg:pb-[84px]">
        <h2 className="text-center font-[family-name:var(--font-poppins)] text-[36px] font-normal leading-[1.05] text-orange lg:text-[45px] lg:leading-[61px]">
          Our Cause Areas
        </h2>
        <div className="mx-auto mt-10 grid max-w-[1200px] justify-items-center gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-[47px] lg:gap-x-[60px] lg:gap-y-[56px]">
          {causeGroups.map((group) => (
            <CauseGroupCard key={group.slug} group={group} cause={bySlug.get(group.slug)} />
          ))}
        </div>
      </section>

      <NewsletterSection />
    </main>
  );
}
