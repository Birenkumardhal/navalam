import Image from "@/components/ui/Image";
import Link from "@/components/ui/Link";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import {
  FaBookOpen,
  FaHeartPulse,
  FaAppleWhole,
  FaPeopleGroup,
  FaHandHoldingHeart,
} from "react-icons/fa6";

// import { Button } from "@/components/ui/Button";
const valueCards = [
  {
    id: "education",
    title: "Education",
    description:
      "Every child has a place to study, learning materials, and encouragement to stay in school.",
    icon: <FaBookOpen />,
    href: "/programs/education-support",
  },
  {
    id: "health",
    title: "Health",
    description:
      "Families can recognise illness early and access guidance before a small problem becomes a crisis.",
    icon: <FaHeartPulse />,
    href: "/programs/health-wellness",
  },
  {
    id: "nutrition",
    title: "Nutrition",
    description:
      "Children receive regular meals to help them grow, concentrate, and stay in school.",
    icon: <FaAppleWhole />,
    href: "/programs/supplying-nutrition",
  },
  {
    id: "community",
    title: "Community",
    description:
      "Neighbours help plan the work and continue it when a project team steps back.",
    icon: <FaPeopleGroup />,
    href: "/programs/community-development",
  },
  {
    id: "care",
    title: "Care",
    description:
      "Households under strain can find steady support close to home—not just a one-time gesture.",
    icon: <FaHandHoldingHeart />,
    href: "/programs/child-welfare-care",
  },
];
// function GradientCta({ href = "/donate", children, className = "" }) {
//   return (
//     <Link
//       href={href}
//       className={`inline-flex items-center justify-center rounded-full gradient-orange font-[family-name:var(--font-lato)] text-white shadow-[0px_6px_17px_0px_rgba(120,80,20,0)] ${className}`}
//     >
//       {children}
//     </Link>
//   );
// }
function ValueCard({ title, description, icon, href }) {
  return (
    <article className="flex h-auto w-full max-w-[339px] flex-col items-center rounded-[37px] bg-white px-2 pb-5 pt-5 shadow-[0px_4px_12px_0px_rgba(0,0,0,0.1)]">
      <div className="relative h-[80px] w-[80px] shrink-0 lg:h-[110px] lg:w-[110px]">
        <Image
          src="/images/vision/value-icon-circle.svg"
          alt=""
          fill
          className="object-contain"
        />

        <div className="absolute inset-0 flex items-center justify-center text-4xl text-orange">
          {icon}
        </div>
      </div>
      <h3 className="mt-5 text-center font-[family-name:var(--font-poppins)] text-[20px] font-normal leading-[1.2] text-green lg:mt-6 lg:text-[24px]">
        {title}
      </h3>
      <p className="mx-auto mt-1 max-w-[282px] text-center font-[family-name:var(--font-poppins)] text-[15px] font-light leading-[22px] text-[#232222] lg:text-[15px]">
        {description}
      </p>
      <div className="mt-auto pt-6">
        {/* <GradientCta className="h-[40px] w-[150px] text-[15px] leading-normal">
          Donate Now
        </GradientCta> */}
        <Link
          href={href}
          aria-label={`Learn more about ${title}`}
          className="gradient-orange inline-flex h-11 items-center justify-center rounded-full px-6 font-[family-name:var(--font-lato)] text-sm text-white sm:h-11 sm:px-8 sm:text-base"
        >
          Learn More
        </Link>
      </div>
    </article>
  );
}
export function VisionPage() {
  return (
    <main className="overflow-x-hidden bg-[#fafafa]">
      <section className="pt-14 lg:pt-[114px]">
        <div className="mx-auto max-w-[1400px] px-[27px] lg:px-[41px]">
          <h1 className="text-center font-[family-name:var(--font-lato)] text-[36px] leading-[1.05] text-green lg:text-[60px] lg:leading-[67px]">
            Our Vision
          </h1>
          <p className="mx-auto mt-5 max-w-[632px] text-center font-[family-name:var(--font-lato)] text-[22px] leading-[30px] text-[#232222] lg:text-[27px]">
            We envision neighbourhoods where education, healthcare, and
            nutritious meals are part of everyday life—not privileges that
            families must struggle to access.
          </p>
          <div className="mt-6 flex justify-center">
            {/* <GradientCta className="h-[50px] w-[180px] text-[17px] leading-normal">
              Join Our Mission
            </GradientCta> */}
            <Link
              href="/get-involved"
              className="gradient-orange inline-flex h-11 items-center justify-center rounded-full px-6 font-[family-name:var(--font-lato)] text-sm text-white sm:h-11 sm:px-8 sm:text-base"
            >
              Join Our Mission
            </Link>
            {/* <Button  size="lg" className="gradient-orange border-0 text-white shadow-[0px_6px_17px_0px_rgba(120,80,20,0)]">
                  Join Our Mission
                </Button> */}
          </div>
        </div>
      </section>

      <section className="mt-10 lg:mt-[40px]">
        <div className="relative mx-auto h-[311px] max-w-[1400px] overflow-hidden lg:h-[714px]">
          <Image
            src="/images/vision/vision banner.jpg"
            alt="Children smiling and raising their hands"
            fill
            className="object-cover"
            sizes="1400px"
            priority
          />
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-[27px] pb-16 pt-16 lg:px-[248px] lg:pb-[96px] lg:pt-[84px]">
        <p className="text-center font-[family-name:var(--font-lato)] text-[34px] leading-[1.1] text-black lg:text-[60px] lg:leading-[67px]">
          Our <span className="text-green">Long-Term Dream</span>
        </p>
        <p className="mx-auto mt-8 max-w-[878px] text-center font-[family-name:var(--font-poppins)] text-[15px] font-light leading-[25px] text-[#3d3d3d] lg:text-[15px] lg:leading-[28px]">
          Our long-term dream is a future where every child completes their
          education, every family can access nutritious food without fear, and
          women and farmers have the skills and opportunities to thrive. We
          envision neighbourhoods that care for shared spaces, health, and one
          another. Navalam Foundation is working towards this future through
          practical programmes, one step at a time.
        </p>
      </section>

      <section className="mx-auto max-w-[1400px] px-[27px]  lg:px-[46px] ">
        <div className="rounded-[10px] bg-[#e2ecd2] px-6 py-8 lg:min-h-[805px] lg:px-[30px] lg:py-[32px]">
          <div className="rounded-[15px] bg-green px-6 py-10 lg:min-h-[758px] lg:px-[70px] lg:py-[32px]">
            <h2 className="text-center font-[family-name:var(--font-lato)] text-[32px] font-medium leading-[1.15] text-white lg:text-[42px] lg:leading-[67px]">
              Our Focus Areas
            </h2>
            <div className="mx-auto mt-8 grid max-w-[1093px] justify-items-center gap-x-[62px] gap-y-[47px] sm:grid-cols-2 lg:mt-[34px] xl:grid-cols-[repeat(3,339px)] xl:justify-center">
              {valueCards.map((card) => (
                <ValueCard
                  key={card.id}
                  title={card.title}
                  description={card.description}
                  icon={card.icon}
                  href={card.href}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-[27px] py-16 text-center lg:py-[100px]">
        <h2 className="font-[family-name:var(--font-lato)] text-[32px] font-light leading-[1.15] text-black lg:text-[45px] lg:leading-[67px]">
          Together,{" "}
          <span className="font-medium text-green">
            we build a future of hope.
          </span>
        </h2>
        <div className="mt-8 flex justify-center lg:mt-[39px]">
          {/* <GradientCta className="h-[50px] w-[180px] text-[17px] leading-normal">
            Support Our Cause
          </GradientCta> */}
          <Link
            href="/programs"
            className="gradient-orange inline-flex h-11 items-center justify-center rounded-full px-6 font-[family-name:var(--font-lato)] text-sm text-white sm:h-11 sm:px-8 sm:text-base"
          >
            Explore Our Causes
          </Link>
        </div>
      </section>

      <NewsletterSection />
    </main>
  );
}
