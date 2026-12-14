import Image from "@/components/ui/Image";
import { AssetImage } from "@/components/ui/AssetImage";
import { Button } from "@/components/ui/Button";
import { CountUp, useCountUp } from "@/components/ui/CountUp";
import { Section } from "@/components/ui/Section";
import { useInView } from "@/hooks/useInView";
import Link from "@/components/ui/Link";

const campaigns = [
  { image: "/images/campaign-1.jpg", title: "Child Development", progress: 65, desc: "Help young minds learn, dream, and build brighter futures.", cap: "Child" },
  { image: "/images/flood.jpg", title: "Flood Relief", progress: 85, desc: "Provide essential nutrition and care to families affected by flooding.", cap: "Flood relief" },
  { image: "/images/campaign-3.jpg", title: "Healthcare", progress: 95, desc: "Your kindness can bring comfort, opportunity, and lasting change.", cap: "Healthcare" },
];

function CampaignProgress({ progress, start }) {
  const current = useCountUp(progress, start);
  return (
    <>
      <div className="mt-4 flex justify-between text-sm text-text-body">
        <span>Funding progress</span>
        <span className="font-semibold tabular-nums">{current}% funded</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-gray-200">
        <div
          className="h-full rounded-full gradient-orange"
          style={{ width: `${current}%` }}
        />
      </div>
    </>
  );
}

export function CampaignsSection() {
  const [statsRef, statsInView] = useInView(0.35);
  const [cardsRef, cardsInView] = useInView(0.25);
  return (
    <Section>
      <div className="relative overflow-hidden rounded-3xl bg-[rgba(128,178,48,0.1)] p-5 sm:p-8">
        <AssetImage
          src="/images/icons/campaigns-wave.svg"
          alt=""
          width={1120}
          height={64}
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-12 w-full object-cover opacity-60"
        />

        <div className="relative z-10 flex flex-col  lg:flex-row lg:items-start lg:justify-between">
          <div className="mb-3">
            <h2 className="section-title">
              Featured <span className="font-medium text-green">Campaigns</span>
            </h2>
            <p className="mt-2 font-[family-name:var(--font-poppins)] text-xl font-light text-foreground sm:text-2xl">
              Urgent Causes That Need Your Support
            </p>
          </div>
          <div className="flex flex-col w-[400px] items-start gap-3 lg:items-end">
            {/* <p className="font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-wide text-text-muted">
              Your donations matter
            </p> */}
            {/* <Button size="sm" className="cursor-pointer">Your donations matter</Button> */}
            <Link
              href="/donate"
              className="gradient-orange inline-flex h-11 items-center justify-center rounded-full px-6 font-[family-name:var(--font-lato)] text-sm text-white sm:h-11 sm:px-8 sm:text-base"
            >
              Your donation matters
            </Link>
          </div>
        </div>
        <div ref={statsRef} className="relative z-10 mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-white"
              >
                <Image
                  src="/images/avatar-1.jpg"
                  alt="Supporter"
                  fill
                  className="object-cover"
                />
                
              </div>
            ))}
          </div>
          <p className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-foreground">
            <CountUp value={17000} suffix="+" start={statsInView} /> people supported
          </p>
        </div>

        <p className="section-copy max-w-xl sm:max-w-md sm:text-right">
          We work together to uplift communities through compassion, action,
          sustainability, and long-term support for vulnerable communities.
        </p>
        </div>
        <div ref={cardsRef} className="relative z-10 mt-16 grid gap-5 lg:grid-cols-3">
          {campaigns.map((campaign, i) => (
            <article key={i} className="overflow-hidden rounded-2xl bg-white">
              <div className="relative h-48">
                <Image
                  src={campaign.image}
                  alt={campaign.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-[family-name:var(--font-poppins)] text-lg font-medium text-foreground">
                    {campaign.title}
                  </h3>
                  <Button size="xs">{campaign.cap}</Button>
                </div>
                <p className="mt-2 text-sm leading-6 text-text-body">
                  {campaign.desc}
                </p>
                <CampaignProgress progress={campaign.progress} start={cardsInView} />
                <div className="mt-4">
                  {/* <Button size="sm">Donate Now</Button> */}
                  <Link
              href="/donate"
              className="gradient-orange inline-flex h-11 items-center justify-center rounded-full px-6 font-[family-name:var(--font-lato)] text-sm text-white sm:h-11 sm:px-8 sm:text-base"
            >
              Donate Now
            </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
