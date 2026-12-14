import Image from "@/components/ui/Image";
import Link from "@/components/ui/Link";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { MonthlyPlanCards } from "@/components/sections/donation/MonthlyPlanCards";
import { DonationImpactCard } from "@/components/sections/donation/DonationFormParts";
import {
  FaCalendarCheck,
  FaBullseye,
  FaSliders,
} from "react-icons/fa6";

const impactItems = [
  {
    title: "Predictable Support",
    description: "Monthly giving provides more consistent support for the Foundation’s developing programmes.",
    icon: <FaCalendarCheck />,
  },
  {
    title: "Where It Goes",
    description: "Choose a cause or support the General Fund, and see how your contribution is allocated.",
    icon: <FaBullseye />,
  },
  {
    title: "Easy to Manage",
    description: "Manage, pause, or change your contribution according to the payment terms.",
    icon: <FaSliders />,
  },
];

export function MonthlyGivingPage() {
  return (
    <main className="overflow-x-hidden bg-[#fafafa]">
      <section className="bg-[#f1f1f1]">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-[27px] py-16 lg:grid-cols-[minmax(0,512px)_minmax(0,448px)] lg:justify-between lg:gap-x-[43px] lg:px-[50px] lg:py-[54px]">
          <div>
            <h1 className="font-[family-name:var(--font-poppins)] text-[32px] font-medium leading-[1.1] text-black lg:text-[60px] lg:leading-[61px]">
              Monthly Giving
            </h1>
            <p className="mt-4 font-[family-name:var(--font-poppins)] text-[17px] font-light leading-[28px] text-black lg:text-[18px]">
              A monthly gift can provide more predictable support as Navalam Foundation develops education, healthcare, nutrition, and community initiatives. Choose an amount that works for you and review the payment terms before confirming.
            </p>
            <Link
              href="#monthly-plans"
              className="mt-5 gradient-orange inline-flex h-11 items-center justify-center rounded-full px-6 font-[family-name:var(--font-lato)] text-sm text-white sm:h-11 sm:px-8 sm:text-base"
            >
              Start Monthly Giving
            </Link>
          </div>

          <div className="relative mx-auto h-[311px] w-full max-w-[448px] sm:h-[425px]">
            <div className="absolute right-0 top-0 h-[311px] w-full max-w-[390px] overflow-hidden rounded-t-[151px] sm:h-[425px] sm:rounded-t-[200px]">
              <Image
                src="/images/monthly-giving/hero-large.png"
                alt="Smiling children supported by monthly giving"
                fill
                className="object-cover"
                sizes="488px"
                priority
              />
            </div>
            <div className="absolute bottom-0 left-[-100px] z-10 h-[185px] w-[168px] overflow-hidden rounded-t-[118px] shadow-[0px_4px_10px_0px_rgba(0,0,0,0.25)] sm:h-[274px] sm:w-[233px] sm:rounded-t-[200px]">
              <Image
                src="/images/monthly-giving/hero-small.png"
                alt="Hands holding a sapling"
                fill
                className="object-cover"
                sizes="291px"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        id="monthly-plans"
        className="scroll-mt-28 mx-auto max-w-[1400px] px-[27px] py-16 lg:px-[53px] lg:py-[84px]"
      >
        <h2 className="text-center font-[family-name:var(--font-poppins)] text-[34px] leading-[1.1] lg:text-[45px] lg:leading-[61px]">
          <span className="text-green">Choose a </span>
          <span className="text-black">Monthly Amount</span>
        </h2>

        <div className="mt-12 lg:mt-[65px]">
          <MonthlyPlanCards />
        </div>
      </section>

      <section className="bg-[#f1f1f1] py-16 lg:py-[84px]">
        <div className="mx-auto max-w-[1400px] px-[27px] lg:px-[50px]">
          <h2 className="text-center font-[family-name:var(--font-poppins)] text-[34px] leading-[1.1] lg:text-[45px] lg:leading-[61px]">
            <span className="text-black">Become a </span>
            <span className="text-green">Monthly Supporter</span>
          </h2>

          <div className="mt-12 grid justify-items-center gap-8 md:grid-cols-2 xl:grid-cols-3 xl:gap-x-[43px] lg:mt-[65px]">
            {impactItems.map((item) => (
              <DonationImpactCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </main>
  );
}
