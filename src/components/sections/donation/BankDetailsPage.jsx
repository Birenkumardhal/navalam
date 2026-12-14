import Image from "@/components/ui/Image";
import Link from "@/components/ui/Link";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { BankDetailsCard } from "@/components/sections/donation/BankDetailsCard";
import { FaBuildingColumns, FaEnvelope, FaReceipt, FaRotateLeft } from "react-icons/fa6";
import { useSiteSettings } from "@/lib/siteSettings";
import { DonationTrustPanel } from "./DonationTrustPanel";
function StepCard({ step, icon: StepIcon, title, children }) {
  return (
    <article className="relative flex h-full flex-col rounded-[28px] border border-black/5 bg-white p-7 shadow-[0px_4px_12px_0px_rgba(0,0,0,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0px_12px_28px_rgba(0,0,0,0.08)]">
      <div className="flex items-center justify-between">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[rgba(128,178,48,0.12)] text-green" aria-hidden>
          <StepIcon className="text-[24px]" />
        </span>
        <span className="font-[family-name:var(--font-poppins)] text-[40px] font-semibold leading-none text-[#efefef]" aria-hidden>
          {String(step).padStart(2, "0")}
        </span>
      </div>
      <h3 className="mt-6 font-[family-name:var(--font-poppins)] text-[20px] font-medium leading-[1.3] text-[#232222]">
        <span className="sr-only">Step {step}: </span>
        {title}
      </h3>
      <p className="mt-3 font-[family-name:var(--font-poppins)] text-[15px] font-light leading-[24px] text-[#5f5f5f]">{children}</p>
    </article>
  );
}

export function BankDetailsPage() {
  const settings = useSiteSettings();
  const email = settings.contactEmail;
  return (
    <main className="overflow-x-hidden bg-[#fafafa]">
      <section className="relative">
        <div className="relative mx-auto h-[311px] max-w-[1400px] overflow-hidden lg:h-[508px]">
          <Image
            src="/images/bank-details/hero.png"
            alt="Financial planning background"
            fill
            className="object-cover object-[center_20%] lg:object-[center_35%]"
            sizes="1400px"
            priority
          />
          <div className="absolute inset-0 bg-[rgba(0,0,0,0.5)]" />

          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
            <h1 className="font-[family-name:var(--font-poppins)] text-[34px] leading-[1.1] lg:text-[56px] lg:leading-[1.1]">
              <span className="font-medium">Bank Transfer </span>
              <span className="font-normal">Details</span>
            </h1>
            <p className="mt-6 max-w-[680px] font-[family-name:var(--font-poppins)] text-[16px] font-light leading-[26px] lg:text-[17px]">
              To donate by bank transfer, use the verified account details below. After transferring, email your name, amount, selected cause, and transaction reference to our official email so we can acknowledge your contribution.
            </p>
            <Link
              href="#bank-details-card"
              className="mt-5 gradient-orange inline-flex h-11 items-center justify-center rounded-full px-6 font-[family-name:var(--font-lato)] text-sm text-white sm:h-11 sm:px-8 sm:text-base"
            >
              View Account Details
            </Link>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-[1400px] px-[27px] pb-12 lg:-mt-[129px] lg:px-[46px] lg:pb-16">
        <div
          id="bank-details-card"
          className="scroll-mt-28 mx-auto min-h-0 w-full max-w-[987px] rounded-[37px] bg-white px-8 py-10 shadow-[0px_4px_12px_0px_rgba(0,0,0,0.1)] lg:min-h-[382px] lg:px-[70px] lg:py-[54px]"
        >
          <BankDetailsCard />
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-[27px] py-12 lg:px-[46px] lg:py-16">
        <div className="mx-auto max-w-[987px]">
          <div className="text-center">
            <p className="font-[family-name:var(--font-lato)] text-sm font-bold uppercase tracking-[0.16em] text-green">After you transfer</p>
            <h2 className="mt-3 font-[family-name:var(--font-poppins)] text-[28px] leading-[1.2] text-[#232222] lg:text-[40px]">
              Three simple steps to <span className="font-medium text-green">confirm your gift</span>
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <StepCard step={1} icon={FaBuildingColumns} title="Make a direct transfer">
              Use the account details above. Include your name and the cause you chose in the payment reference.
            </StepCard>
            <StepCard step={2} icon={FaEnvelope} title="Email your reference">
              Send your name, amount, cause and transaction reference
              {email ? (
                <>
                  {" "}to{" "}
                  <a href={`mailto:${email}`} className="break-words font-normal text-[#3f6212] underline underline-offset-2">{email}</a>
                </>
              ) : " to the Foundation"}{" "}
              if you would like an acknowledgement.
            </StepCard>
            <StepCard step={3} icon={FaReceipt} title="Receive a written record">
              Once we match your transfer, we reply by email with an acknowledgement. For an 80G receipt, include your PAN and postal address.
            </StepCard>
          </div>

          <div className="mt-6 flex flex-col gap-4 rounded-[24px] border border-[rgba(241,132,5,0.25)] bg-[rgba(241,132,5,0.06)] px-6 py-5 sm:flex-row sm:items-center">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-orange" aria-hidden>
              <FaRotateLeft className="text-[18px]" />
            </span>
            <p className="font-[family-name:var(--font-poppins)] text-[15px] font-light leading-[24px] text-[#3f3f3f]">
              <strong className="font-medium text-[#232222]">Refunds:</strong> if you transferred the wrong amount or to the wrong cause, write to us within 7 days with the transaction reference. See our{" "}
              <Link href="/refund-policy" className="text-[#3f6212] underline underline-offset-2">Refund Policy</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-[27px] py-12 lg:px-[46px] lg:py-16">
        <DonationTrustPanel className="mx-auto max-w-[987px]" showGateway={false} />
      </section>

      <NewsletterSection />
    </main>
  );
}
