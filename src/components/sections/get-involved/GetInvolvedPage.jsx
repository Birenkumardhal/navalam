import Image from "@/components/ui/Image";
import Link from "@/components/ui/Link";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { AssetImage } from "@/components/ui/AssetImage";
import { FaHandshake, FaShareAltSquare, } from "react-icons/fa";
import { FaCircleDollarToSlot,  FaShieldHalved } from "react-icons/fa6";
const heroDescription =
  "You can volunteer, partner with us, offer corporate social responsibility (CSR) support, or express interest in future trustee opportunities. Each pathway provides clear information and a simple next step.";
const involvementCards = [
  {
    title: "Volunteer",
    description: "Share your time and skills to support our programmes and community work.",
    cta: "Get Involved",
    tall: false,
    href: "/get-involved/volunteer",
    icon: <FaCircleDollarToSlot />,
  },
  {
    title: "Partner With Us",
    description: "Work with Navalam Foundation through local partnerships, resources, or expertise.",
    cta: "Start a Conversation",
    tall: false,
    href: "/get-involved/partner-with-us",
    icon: <FaHandshake />,
  },
  {
    title: "Corporate Partnerships",
    description: "Support our programmes through CSR partnerships, funding, or in-kind contributions.",
    cta: "Discuss a Partnership",
    tall: true,
    href: "/get-involved/csr",
    icon: <FaShareAltSquare />,
  },
  {
    title: "Future Trustee Opportunities",
    description: "Learn about future governance opportunities as the Foundation develops.",
    cta: "Learn More",
    tall: true,
    href: "/get-involved/become-a-trustee",
    icon: <FaShieldHalved />,
  },
];
const gridImages = [
  {
    src: "/images/get-involved/grid-1.png",
    radius: "rounded-br-[50px]",
    border: "border-orange",
  },
  {
    src: "/images/get-involved/grid-2.png",
    radius: "rounded-bl-[50px]",
    border: "border-green",
  },
  {
    src: "/images/get-involved/grid-3.png",
    radius: "rounded-tr-[50px]",
    border: "border-green",
  },
  {
    src: "/images/get-involved/grid-4.png",
    radius: "rounded-tl-[50px]",
    border: "border-orange",
  },
];
function HeroGridCell({ src, alt, radius, border, priority = false }) {
  return (
    <div className="relative h-[185px] w-full sm:h-[217px] sm:max-w-[331px]">
      <div
        className={`pointer-events-none absolute -left-1 -top-1 h-[calc(100%+8px)] w-[calc(100%+8px)] border ${border} ${radius}`}
      />
      <div className={`relative h-full w-full overflow-hidden ${radius}`}>
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes="406px"
          priority={priority}
        />
      </div>
    </div>
  );
}
function AvatarRow() {
  return (
    <div className="flex items-center justify-center">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className={`relative h-[70px] w-[70px] overflow-hidden rounded-full border-[5px] border-white shadow-[2px_2px_4px_0px_rgba(0,0,0,0.25)] ${index > 0 ? "-ml-[14px]" : ""}`}
        >
          <Image
            src="/images/get-involved/avatar.png"
            alt=""
            fill
            className="object-cover"
            sizes="109px"
          />
        </div>
      ))}
    </div>
  );
}
function InvolvementCard({ title, description, cta, tall = false, href, icon }) {
  return (
    <article
      className={`group relative w-full max-w-[623px] rounded-[15px] bg-[rgba(128,178,48,0.2)] px-[22px] pb-[28px] pt-[28px] ${tall ? "min-h-[398px]" : "min-h-[374px]"}`}
    >
      {href ? (
        <Link
          href={href}
          className="absolute inset-0 z-20 rounded-[15px] focus-visible:outline focus-visible:outline-4 focus-visible:outline-orange"
          aria-label={`${title}: ${cta}`}
        />
      ) : null}
      <div className="absolute left-1/2 top-[-29px] z-10 -translate-x-1/2">
        <div className="relative h-[100px] w-[100px]">
          <AssetImage
            src="/images/get-involved/icon-circle.svg"
            alt=""
            fill
            className="object-contain"
          />
          <div className="absolute inset-0 flex items-center justify-center text-4xl text-green ">
            {/* <Image
              src="/images/get-involved/card-icon.png"
              alt=""
              width={92}
              height={92}
              className="h-[77px] w-[77px] object-contain"
            /> */}
            {icon}
          </div>
        </div>
      </div>

      <div
        className={`mx-auto flex w-full max-w-[589px] flex-col items-center rounded-[15px] bg-green px-6 pb-10 pt-[65px] text-center text-white sm:px-10 ${tall ? "min-h-[349px]" : "min-h-[328px]"}`}
      >
        <h3 className="font-[family-name:var(--font-poppins)] text-[29px] font-normal leading-[37px] lg:text-[35px]">
          {title}
        </h3>
        <p className="mt-4 max-w-[416px] font-[family-name:var(--font-lato)] text-[18px] leading-[26px] text-white">
          {description}
        </p>

        <span className="relative z-30 mt-8 inline-flex h-12 items-center justify-center rounded-full border-2 border-[rgba(255,255,255,0.8)] bg-white px-8 font-[family-name:var(--font-lato)] text-base font-semibold text-[#3f6212] transition group-hover:bg-[#fff7ea]">
          {cta}
        </span>
      </div>

      <div className="absolute bottom-[-20px] left-1/2 z-10 -translate-x-1/2">
        <AvatarRow />
      </div>
    </article>
  );
}
export function GetInvolvedPage() {
  return (
    <main className="overflow-x-hidden bg-[#fffdfd]">
      <section className="mx-auto max-w-[1400px] px-[27px] pb-16 pt-10 lg:px-[46px] lg:pb-[87px] lg:pt-[24px]">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,512px)_minmax(0,664px)] lg:justify-between lg:gap-x-[43px]">
          <div className="lg:pt-[54px]">
            <h1 className="font-[family-name:var(--font-poppins)] text-[32px] font-normal leading-[1.1] text-[#232222] lg:text-[60px] lg:leading-[61px]">
              Get <span className="font-light text-green">Involved</span>
            </h1>
            <p className="mt-4 font-[family-name:var(--font-poppins)] text-[20px] font-light leading-[26px] text-[#232222] lg:mt-6 lg:text-[27px]">
              Choose how you would like to contribute
            </p>
            <p className="mt-4 max-w-[512px] whitespace-pre-wrap font-[family-name:var(--font-poppins)] text-[15px] font-light leading-[24px] text-[#6b6b6b] lg:mt-5">
              {heroDescription}
            </p>
            <div className="mt-8 lg:mt-10">
              <Link
                href="#involvement-options"
                className="gradient-orange inline-flex h-11 items-center justify-center rounded-full px-6 font-[family-name:var(--font-lato)] text-sm text-white sm:h-11 sm:px-8 sm:text-base"
              >
                Explore Ways to Get Involved
              </Link>
            </div>
          </div>

          <div className="mx-auto grid w-full max-w-[664px] grid-cols-2 gap-[14px] justify-items-center">
            {gridImages.map((item, index) => (
              <HeroGridCell
                key={item.src}
                src={item.src}
                alt={`Community involvement ${index + 1}`}
                radius={item.radius}
                border={item.border}
                priority={index < 2}
              />
            ))}
          </div>
        </div>
      </section>

      <section
        id="involvement-options"
        className="scroll-mt-24 bg-[#fafafa] pb-24 pt-16 lg:pb-[118px] lg:pt-[87px]"
      >
        <div className="mx-auto max-w-[1400px] px-[27px] lg:px-[46px]">
          <div className="grid justify-items-center gap-x-[43px] gap-y-[92px] lg:grid-cols-2">
            {involvementCards.map((card) => (
              <InvolvementCard
                key={card.title}
                title={card.title}
                description={card.description}
                cta={card.cta}
                tall={card.tall}
                href={card.href}
                icon={card.icon}
              />
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </main>
  );
}
