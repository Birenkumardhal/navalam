import Image from "@/components/ui/Image";
import Link from "@/components/ui/Link";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { AssetImage } from "@/components/ui/AssetImage";
import { DonationTrustPanel } from "./DonationTrustPanel";
const heroDescription =
  "Choose how you would like to help: make a one-time donation, give monthly, provide in-kind support, or transfer funds directly to the Foundation. Your support can help us develop work in education, healthcare, nutrition, environmental action, livelihoods, and community development.";
const transparencyDescription =
  "Navalam Foundation is committed to clear and responsible financial management. Our annual reports and detailed financial statements are currently being prepared. Governance policies and compliance documents will be published as they are finalised. Until then, please contact us for information about our governance and donation practices.";
const transparencyItems = [
  { label: "Annual Reports", status: "Coming soon", color: "bg-green" },
  { label: "Financial Statements", status: "In preparation", color: "bg-yellow" },
  { label: "Governance Policies", status: "To be published", color: "bg-orange" },
  { label: "Compliance Documents", status: "Available on request", color: "bg-[#f28c06]" },
];
const donationCards = [
  {
    title: "One-time Donation",
    icon: "/images/donation/icon-onetime.png",
    iconWidth: 120,
    iconHeight: 99,
    href: "/donate/one-time",
    cta: "Donate Now",
    description: "A single gift to support education, healthcare, nutrition, or community care.",
  },
  {
    title: "Monthly Giving",
    icon: "/images/donation/icon-monthly.png",
    iconWidth: 130,
    iconHeight: 130,
    href: "/donate/monthly-giving",
    cta: "Start Monthly Giving",
    description: "A recurring gift that helps us plan and develop support more consistently.",
  },
  {
    title: "In-kind Support",
    icon: "/images/donation/icon-inkind.png",
    iconWidth: 148,
    iconHeight: 130,
    href: "/donate/in-kind-support",
    cta: "Offer Support",
    description: "Offer approved items, supplies, or professional skills. Please contact us before sending anything.",
  },
  {
    title: "Bank Transfer",
    icon: "/images/donation/icon-bank.png",
    iconWidth: 130,
    iconHeight: 100,
    href: "/donate/bank-details",
    cta: "View Bank Details",
    description: "View our verified bank details and send the transfer reference if you need an acknowledgement.",
  },
];
const donationGrid = [
  {
    type: "image",
    src: "/images/donation/grid-1.webp",
    alt: "Volunteer helping children",
  },
  {
    type: "card",
    ...donationCards[0],
  },
  {
    type: "card",
    ...donationCards[1],
  },
  {
    type: "card",
    ...donationCards[2],
  },
  {
    type: "card",
    ...donationCards[3],
  },
  {
    type: "image",
    src: "/images/donation/grid-2.webp",
    alt: "Donation handoff",
  },
];
function DonationCard({ title, icon, iconWidth, iconHeight, href = "#", cta, description }) {
  return (
    <article className="relative flex h-auto w-full max-w-[396px] flex-col items-center rounded-[37px] bg-white px-8 pb-10 pt-[24px] shadow-[0px_4px_12px_0px_rgba(0,0,0,0.1)]">
      <div className="relative flex h-[80px] w-[80px] items-center justify-center p-[17px]">
        <AssetImage
          src="/images/donation/icon-circle.svg"
          alt=""
          width={131}
          height={131}
          className="absolute inset-0 h-[80px] w-[80px] object-contain"
        />
        <Image
          src={icon}
          alt=""
          width={iconWidth}
          height={iconHeight}
          className="relative z-10 object-contain"
          style={{ width: iconWidth, height: iconHeight }}
        />
      </div>

      <h3 className="mt-6 text-center font-[family-name:var(--font-poppins)] text-[24px] leading-[32px] text-green">
        {title}
      </h3>
      <p className="max-w-[282px] text-center font-[family-name:var(--font-poppins)] text-[15px] font-light leading-[22px] text-[#232222] mt-4">
        {description}
      </p>
      <Link
        href={href}
        className="mt-6 gradient-orange inline-flex h-11 items-center justify-center rounded-full px-6 font-[family-name:var(--font-lato)] text-sm text-white sm:h-11 sm:px-8 sm:text-base"
      >
        {cta}
      </Link>
    </article>
  );
}
function GridImage({ src, alt }) {
  return (
    <div className="relative h-[334px] w-full max-w-[396px] overflow-hidden rounded-[37px]">
      <Image src={src} alt={alt} fill className="object-cover" sizes="495px" />
    </div>
  );
}
export function DonationPage() {
  return (
    <main className="overflow-x-hidden bg-white">
      <div
        className="bg-no-repeat "
        style={{
          backgroundImage: "url('/images/donation/hero.webp')",
          backgroundPosition: "left center",
          backgroundSize: "auto 100%",
        }}
      >
        <section className="mx-auto max-w-[1400px] px-[27px] pb-16 pt-10 lg:px-[46px] lg:pb-[65px] lg:pt-[24px]">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,775px)_minmax(0,1fr)] lg:gap-x-[43px]">
            <div className="relative mx-auto h-[281px] w-full max-w-[775px] overflow-hidden rounded-tr-[168px] rounded-br-[168px]  sm:rounded-tr-[272.5px] sm:rounded-br-[272.5px] lg:mx-0 lg:h-[403px]">
            </div>

            <div className="flex flex-col items-end text-right">
              <h1 className="font-[family-name:var(--font-poppins)] text-[34px] font-normal leading-[1.05] text-orange lg:text-[56px] lg:leading-[61px]">
                Support Navalam Foundation
              </h1>
              <p className="mt-6 max-w-[526px] font-[family-name:var(--font-poppins)] text-[16px] font-light leading-[26px] text-[#4b4b4b] lg:text-[17px]">
                {heroDescription}
              </p>
              <Link
                href="#donation-options"
                className=" mt-7 gradient-orange inline-flex h-11 items-center justify-center rounded-full px-6 font-[family-name:var(--font-lato)] text-sm text-white sm:h-11 sm:px-8 sm:text-base"
              >
                Choose How to Give
              </Link>
            </div>
          </div>
        </section>
      </div>
      <div className="bg-[#fafafa] ">
        <section
          id="donation-options"
          className="scroll-mt-28 mx-auto max-w-[1400px] px-[27px] lg:px-[46px] "
        >
          <div className="rounded-[20px] py-12  lg:py-[90px]">
            <div className="grid justify-center gap-x-[42px] gap-y-[49px] md:grid-cols-2 xl:grid-cols-3">
              {donationGrid.map((cell, index) =>
                cell.type === "image" ? (
                  <GridImage
                    key={`${cell.src}-${index}`}
                    src={cell.src}
                    alt={cell.alt}
                  />
                ) : (
                  <DonationCard
                    key={cell.title}
                    title={cell.title}
                    icon={cell.icon}
                    iconWidth={cell.iconWidth}
                    iconHeight={cell.iconHeight}
                    href={cell.href}
                    cta={cell.cta}
                    description={cell.description}
                  />
                ),
              )}
            </div>
          </div>
        </section>
      </div>
      <section className="bg-[#f6fbee] py-16 lg:py-[84px]">
        <div className="mx-auto grid max-w-[1400px] items-start gap-12 px-[27px] lg:grid-cols-[minmax(0,560px)_minmax(0,440px)] lg:justify-between lg:gap-x-[43px] lg:px-[46px]">
          <div>
            <h2 className="font-[family-name:var(--font-poppins)] text-[32px] leading-[1.1] text-[#232222] lg:text-[45px] lg:leading-[61px]">
              Transparency
            </h2>
            <p className="mt-4 font-[family-name:var(--font-poppins)] text-[20px] font-light leading-[26px] text-[#232222] lg:text-[27px]">
              See How Donations Are Managed
            </p>
            <p className="mt-6 max-w-[560px] font-[family-name:var(--font-poppins)] text-[15px] font-light leading-[24px] text-[#4b4b4b] lg:text-[16px]">
              {transparencyDescription}
            </p>

            <ul className="mt-10 space-y-[18px]">
              {transparencyItems.map((item) => (
                <li key={item.label} className="flex items-center justify-between gap-6 border-b border-[#dfe8d2] pb-3">
                  <div className="flex items-center gap-3">
                    <span className={`h-4 w-4 shrink-0 rounded-full ${item.color}`} aria-hidden />
                    <span className="font-[family-name:var(--font-lato)] text-[15px] font-medium leading-[20px] text-[#374151]">
                      {item.label}
                    </span>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 font-[family-name:var(--font-inter)] text-[13px] font-medium text-[#3f6212] shadow-sm">
                    {item.status}
                  </span>
                </li>
              ))}
            </ul>
            <Link href="/contact" className="mt-8 inline-flex text-[15px] font-medium text-[#3f6212] underline underline-offset-4">
              Contact us about governance and donation practices
            </Link>
          </div>

          <DonationTrustPanel />
        </div>
      </section>

      <NewsletterSection />
    </main>
  );
}
