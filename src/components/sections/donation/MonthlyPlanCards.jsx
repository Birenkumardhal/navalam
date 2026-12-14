import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaCheck } from "react-icons/fa6";
import { startDonation } from "@/services/payments";
import { DonationTrustPanel } from "./DonationTrustPanel";
import {
  CauseSelect,
  DonationConsent,
  DonorField,
  PaymentMethodPicker,
  ReceiptNote,
  formatInr,
} from "./DonationFormParts";

const plans = [
  { value: 500, description: "A flexible monthly contribution towards the Foundation’s programmes." },
  { value: 1000, description: "Support education, healthcare, nutrition, or community initiatives." },
  { value: 2500, description: "Make a larger monthly contribution to a selected cause or the General Fund." },
];

function PlanCard({ value, description, selected, onSelect }) {
  return (
    <article
      className={`flex h-full w-full max-w-[396px] flex-col items-center rounded-[37px] bg-white px-8 pb-10 pt-12 shadow-[0px_4px_12px_0px_rgba(0,0,0,0.1)] transition ${
        selected ? "ring-2 ring-green" : ""
      }`}
    >
      <p className="font-[family-name:var(--font-poppins)] text-[34px] leading-[1.1] text-green lg:text-[40px] lg:leading-[41px]">
        {formatInr(value)}
      </p>
      <p className="mt-1 font-[family-name:var(--font-poppins)] text-[18px] text-[#3f6212]">per month</p>
      <p className="mt-3 max-w-[282px] flex-1 text-center font-[family-name:var(--font-poppins)] text-[16px] font-light leading-[24px] text-[#232222]">
        {description}
      </p>
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={selected}
        className={`mt-6 inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-8 font-[family-name:var(--font-lato)] text-base text-white ${
          selected ? "bg-green" : "gradient-orange"
        }`}
      >
        {selected ? (
          <>
            <FaCheck aria-hidden /> Selected
          </>
        ) : (
          "Select"
        )}
      </button>
    </article>
  );
}

export function MonthlyPlanCards() {
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [method, setMethod] = useState("UPI");
  const [causeSlug, setCauseSlug] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const plan = selectedPlan === null ? null : plans[selectedPlan];

  function choose(index) {
    setSelectedPlan(index);
    setError("");
    requestAnimationFrame(() => document.getElementById("monthly-form")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!plan) {
      setError("Choose a monthly amount above first.");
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
        amount: plan.value,
        type: "monthly",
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
    <div>
      <div className="grid justify-items-center gap-8 md:grid-cols-2 xl:grid-cols-3 xl:gap-x-[43px]">
        {plans.map((item, index) => (
          <PlanCard key={item.value} {...item} selected={selectedPlan === index} onSelect={() => choose(index)} />
        ))}
      </div>

      <div id="monthly-form" className="mt-14 grid scroll-mt-28 gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
        <div className="rounded-[24px] bg-white px-6 py-8 shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)] sm:px-8">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <h3 className="font-[family-name:var(--font-poppins)] text-2xl text-[#232222]">
              {plan ? `Give ${formatInr(plan.value)} every month` : "Choose a monthly amount above"}
            </h3>
            <div className="grid gap-6 lg:grid-cols-2">
              <DonorField label="Full Name" name="name" placeholder="Enter your full name" autoComplete="name" />
              <DonorField label="Email Address" name="email" type="email" placeholder="Enter your email address" autoComplete="email" />
            </div>
            <DonorField label="Phone Number" name="phone" type="tel" placeholder="Enter your phone number" optional autoComplete="tel" />
            <CauseSelect value={causeSlug} onChange={setCauseSlug} />
            <PaymentMethodPicker value={method} onChange={setMethod} />
            <DonationConsent recurring />
            <ReceiptNote recurring />
            {error ? <p className="text-center text-sm text-orange" role="alert">{error}</p> : null}
            <div className="flex flex-col items-center gap-2">
              <button
                type="submit"
                disabled={pending}
                className="gradient-orange inline-flex h-12 cursor-pointer items-center justify-center rounded-full px-10 font-[family-name:var(--font-lato)] text-base text-white disabled:opacity-60"
              >
                {pending ? "Opening payment…" : "Continue to Payment"}
              </button>
              <p className="max-w-md text-center text-xs leading-5 text-[#6b6b6b]">
                You pay the first month now in a secure payment window. The Foundation will confirm with you how the following monthly payments are collected.
              </p>
            </div>
          </form>
        </div>
        <DonationTrustPanel compact />
      </div>
    </div>
  );
}
