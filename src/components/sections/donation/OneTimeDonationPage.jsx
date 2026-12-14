import { useState } from "react";
import { ButtonSpinner } from "@/components/ui/Loader";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FaBullseye, FaHandHoldingHeart, FaReceipt } from "react-icons/fa6";
import Image from "@/components/ui/Image";
import Link from "@/components/ui/Link";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { startDonation } from "@/services/payments";
import { DonationTrustPanel } from "./DonationTrustPanel";
import {
  CauseSelect,
  DonationConsent,
  DonationImpactCard,
  DonorField,
  MAX_AMOUNT,
  MIN_AMOUNT,
  PaymentMethodPicker,
  ReceiptNote,
  amountError,
  formatInr,
  inputClass,
  labelClass,
} from "./DonationFormParts";

const PRESET_AMOUNTS = [500, 1000, 2500];
const CUSTOM = "custom";

const impactItems = [
  {
    title: "Practical Support",
    description: "A one-time gift can help with immediate needs such as meals, school materials, health support, or community assistance.",
    icon: <FaHandHoldingHeart />,
  },
  {
    title: "Choose Where to Give",
    description: "Choose a cause or support the General Fund, which allows the Foundation to direct resources where they are most needed.",
    icon: <FaBullseye />,
  },
  {
    title: "Clear Records",
    description: "Request an acknowledgement and updates about how donations are managed.",
    icon: <FaReceipt />,
  },
];

function AmountTile({ label, selected, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`flex h-[60px] w-full cursor-pointer items-center justify-center rounded-[10px] border-2 font-[family-name:var(--font-poppins)] text-[19px] text-black transition ${
        selected ? "border-green bg-white shadow-[0_4px_14px_rgba(128,178,48,0.2)]" : "border-transparent bg-[#e4e4e4] hover:border-green/50"
      }`}
    >
      {label}
    </button>
  );
}

export function OneTimeDonationPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [amountChoice, setAmountChoice] = useState(500);
  const [customAmount, setCustomAmount] = useState("");
  const [method, setMethod] = useState("UPI");
  const [causeSlug, setCauseSlug] = useState(() => params.get("cause") || "");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const amount = amountChoice === CUSTOM ? Number(customAmount) : amountChoice;
  const customError = amountChoice === CUSTOM && customAmount !== "" ? amountError(amount) : "";
  const amountReady = (amountChoice !== CUSTOM || customAmount !== "") && !amountError(amount);

  async function handleSubmit(event) {
    event.preventDefault();
    const problem = amountChoice === CUSTOM && customAmount === "" ? "Enter a custom amount." : amountError(amount);
    if (problem) {
      setError(problem);
      return;
    }
    const form = new FormData(event.currentTarget);
    setError("");
    setPending(true);
    try {
      const id = await startDonation({
        donorName: String(form.get("name") || "").trim(),
        email: String(form.get("email") || "").trim(),
        phone: String(form.get("phone") || "").trim(),
        amount,
        type: "one-time",
        method,
        causeSlug: causeSlug || undefined,
      });
      navigate(`/donate/thank-you?id=${id}`);
    } catch (err) {
      setPending(false);
      if (!err.dismissed) setError(err.message);
    }
  }

  return (
    <main className="overflow-x-hidden bg-[#fafafa]">
      <section className="bg-[#f1f1f1]">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-[27px] py-16 lg:grid-cols-[minmax(0,612px)_minmax(0,448px)] lg:justify-between lg:gap-x-[30px] lg:px-[50px] lg:py-[54px]">
          <div>
            <h1 className="font-[family-name:var(--font-poppins)] text-[32px] font-medium leading-[1.1] text-black lg:text-[60px] lg:leading-[61px]">
              One-Time Donation
            </h1>
            <p className="mt-4 font-[family-name:var(--font-poppins)] text-[17px] font-light leading-[28px] text-black lg:text-[18px]">
              Make a one-time donation to support Navalam Foundation’s work in education, healthcare, nutrition, livelihoods, and community development. Choose a cause, enter your amount, and select your preferred payment method.
            </p>
            <Link
              href="#donation-form"
              className="mt-6 gradient-orange inline-flex h-11 items-center justify-center rounded-full px-8 font-[family-name:var(--font-lato)] text-base text-white"
            >
              Donate Now
            </Link>
          </div>

          <div className="relative mx-auto h-[311px] w-full max-w-[448px] sm:h-[425px]">
            <div className="absolute right-0 top-0 h-[311px] w-full max-w-[390px] overflow-hidden rounded-t-[151px] sm:h-[425px] sm:rounded-t-[200px]">
              <Image src="/images/one-time-donation/hero-large.png" alt="Hands holding soil with coins and a sprout" fill className="object-cover" sizes="488px" priority />
            </div>
            <div className="absolute bottom-0 left-0 z-10 h-[185px] w-[168px] overflow-hidden rounded-t-[118px] shadow-[0px_4px_10px_0px_rgba(0,0,0,0.25)] sm:h-[274px] sm:w-[233px] sm:rounded-t-[200px]">
              <Image src="/images/one-time-donation/hero-small.png" alt="Hands exchanging coins for a donation" fill className="object-cover" sizes="291px" />
            </div>
          </div>
        </div>
      </section>

      <section id="donation-form" className="mx-auto max-w-[1400px] scroll-mt-28 px-[27px] py-16 lg:px-[50px] lg:py-[84px]">
        <h2 className="text-center font-[family-name:var(--font-poppins)] text-[34px] leading-[1.1] lg:text-[45px] lg:leading-[61px]">
          <span className="text-green">Donation </span>
          <span className="text-black">Amount</span>
        </h2>
        <p className="mt-2 text-center font-[family-name:var(--font-inter)] text-[14px] text-[#5f5f5f]">
          All amounts are in Indian Rupees (INR).
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
          <form className="space-y-[26px]" onSubmit={handleSubmit}>
            <fieldset>
              <legend className="sr-only">Choose an amount</legend>
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {PRESET_AMOUNTS.map((value) => (
                  <AmountTile key={value} label={formatInr(value)} selected={amountChoice === value} onSelect={() => setAmountChoice(value)} />
                ))}
                <AmountTile label="Custom Amount" selected={amountChoice === CUSTOM} onSelect={() => setAmountChoice(CUSTOM)} />
              </div>
            </fieldset>

            {amountChoice === CUSTOM ? (
              <div className="max-w-sm">
                <label htmlFor="custom-amount" className={labelClass}>Custom Amount (INR)</label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-[18px] top-1/2 mt-0.5 -translate-y-1/2 text-[15px] text-[#232222]" aria-hidden>₹</span>
                  <input
                    id="custom-amount"
                    required
                    inputMode="numeric"
                    value={customAmount}
                    onChange={(event) => setCustomAmount(event.target.value.replace(/[^\d]/g, "").slice(0, 8))}
                    placeholder="Enter amount"
                    aria-invalid={Boolean(customError)}
                    aria-describedby="custom-amount-help"
                    className={`${inputClass} pl-9`}
                  />
                </div>
                <p id="custom-amount-help" className={`mt-1 text-xs ${customError ? "text-orange" : "text-[#6b6b6b]"}`}>
                  {customError || `Between ${formatInr(MIN_AMOUNT)} and ${formatInr(MAX_AMOUNT)}, in whole rupees.`}
                </p>
              </div>
            ) : null}

            <div className="grid gap-[24px] lg:grid-cols-2">
              <DonorField label="Full Name" name="name" placeholder="Enter your full name" autoComplete="name" />
              <DonorField label="Mobile Number" name="phone" type="tel" placeholder="Enter your mobile number" autoComplete="tel" />
            </div>
            <DonorField label="Email Address" name="email" type="email" placeholder="Enter your email address" autoComplete="email" />
            <CauseSelect value={causeSlug} onChange={setCauseSlug} />
            <PaymentMethodPicker value={method} onChange={setMethod} />
            <DonationConsent />
            <ReceiptNote />

            {error ? <p className="text-center text-sm text-orange" role="alert">{error}</p> : null}

            <div className="flex flex-col items-center gap-2">
              <button
                type="submit"
                disabled={pending}
                className="gradient-orange inline-flex h-12 cursor-pointer items-center justify-center rounded-full px-10 font-[family-name:var(--font-lato)] text-base text-white disabled:opacity-60"
              >
                {pending ? <ButtonSpinner>Opening payment…</ButtonSpinner> : `Continue to Payment${amountReady ? ` · ${formatInr(amount)}` : ""}`}
              </button>
              <p className="text-xs text-[#6b6b6b]">You will confirm the payment in a secure payment window.</p>
            </div>
          </form>

          <DonationTrustPanel compact />
        </div>
      </section>

      <section className="bg-[#f1f1f1] py-16 lg:py-[84px]">
        <div className="mx-auto max-w-[1400px] px-[27px] lg:px-[50px]">
          <h2 className="text-center font-[family-name:var(--font-poppins)] text-[32px] leading-[1.15] text-black lg:text-[42px]">
            How Your <span className="text-green">Donation Helps</span>
          </h2>
          <p className="mx-auto mt-3 max-w-[760px] text-center font-[family-name:var(--font-poppins)] text-[16px] font-light leading-[26px] text-[#3f3f3f]">
            Your donation can help us develop support for education, healthcare, nutrition, and community development.
          </p>
          <div className="mt-10 grid justify-items-center gap-8 md:grid-cols-2 xl:grid-cols-3">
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
