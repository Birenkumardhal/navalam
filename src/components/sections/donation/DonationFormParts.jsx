import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { FaBuildingColumns, FaMobileScreenButton, FaRegCreditCard } from "react-icons/fa6";
import Link from "@/components/ui/Link";
import { causeOptions } from "@/lib/causeGroups";

export const MIN_AMOUNT = 10;
export const MAX_AMOUNT = 1000000;

export const PAYMENT_METHODS = [
  { value: "UPI", label: "UPI", icon: <FaMobileScreenButton />, note: "Google Pay, PhonePe, Paytm and other UPI apps" },
  { value: "Card", label: "Card", icon: <FaRegCreditCard />, note: "Debit or credit card" },
  { value: "Net Banking", label: "Net Banking", icon: <FaBuildingColumns />, note: "Your bank’s internet banking" },
];

export const inputClass =
  "mt-1 h-[50px] w-full rounded-[10px] border border-[#c2c2c2] bg-white px-[18px] font-[family-name:var(--font-inter)] text-[15px] text-[#232222] placeholder:text-[#9e9e9e] focus:outline-none focus:ring-1 focus:ring-green";

export const labelClass = "font-[family-name:var(--font-outfit)] text-[14px] leading-[29px] tracking-[-0.235px] text-black";

export function formatInr(value) {
  return `₹${Number(value).toLocaleString("en-IN")}`;
}

/** Returns an error message, or "" when the amount is valid. */
export function amountError(amount) {
  if (!Number.isInteger(amount)) return "Enter the amount in whole rupees.";
  if (amount < MIN_AMOUNT) return `The minimum donation is ${formatInr(MIN_AMOUNT)}.`;
  if (amount > MAX_AMOUNT) return `For gifts above ${formatInr(MAX_AMOUNT)}, please use a bank transfer or contact us.`;
  return "";
}

export function DonorField({ label, name, type = "text", placeholder, optional = false, autoComplete, className = "" }) {
  return (
    <div className={className}>
      <label htmlFor={`donor-${name}`} className={labelClass}>
        {label}
        {optional ? <span className="text-[#8a8a8a]"> (optional)</span> : null}
      </label>
      <input id={`donor-${name}`} required={!optional} name={name} type={type} placeholder={placeholder} autoComplete={autoComplete} className={inputClass} />
    </div>
  );
}

/** General Fund plus the five cause groups. */
export function CauseSelect({ value, onChange }) {
  const [live, setLive] = useState([]);
  useEffect(() => {
    api("/api/causes?limit=50", { timeout: 30000 })
      .then((data) => setLive((data?.causes || []).filter((cause) => cause.status === "active")))
      .catch(() => {});
  }, []);
  const liveSlugs = new Set(live.map((cause) => cause.slug));
  const options = causeOptions(live).filter((option) => !option.slug || !live.length || liveSlugs.has(option.slug));
  return (
    <div>
      <label htmlFor="donation-cause" className={labelClass}>Choose a Cause</label>
      <select id="donation-cause" value={value} onChange={(event) => onChange(event.target.value)} className={inputClass}>
        {options.map((option) => (
          <option key={option.slug || "general"} value={option.slug}>{option.title}</option>
        ))}
      </select>
      <p className="mt-1 text-xs leading-5 text-[#6b6b6b]">The General Fund lets the Foundation direct resources where they are most needed.</p>
    </div>
  );
}

export function PaymentMethodPicker({ value, onChange }) {
  return (
    <fieldset>
      <legend className={labelClass}>Payment Method</legend>
      <div className="mt-2 grid gap-3 sm:grid-cols-3">
        {PAYMENT_METHODS.map((item) => {
          const selected = value === item.value;
          return (
            <label
              key={item.value}
              className={`flex cursor-pointer items-center gap-3 rounded-[14px] border-2 bg-white px-4 py-3 transition ${
                selected ? "border-green shadow-[0_4px_14px_rgba(128,178,48,0.2)]" : "border-[#e1e1e1] hover:border-green/60"
              }`}
            >
              <input type="radio" name="payment-method" value={item.value} checked={selected} onChange={() => onChange(item.value)} className="sr-only" />
              <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xl ${selected ? "bg-green text-white" : "bg-[#f3f6ee] text-[#3f6212]"}`} aria-hidden>
                {item.icon}
              </span>
              <span>
                <span className="block font-[family-name:var(--font-poppins)] text-[17px] text-black">{item.label}</span>
                <span className="block text-xs leading-4 text-[#6b6b6b]">{item.note}</span>
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export function DonationConsent({ recurring = false }) {
  return (
    <div className="space-y-3">
      <label className="flex items-start gap-3 font-[family-name:var(--font-inter)] text-[14px] leading-6 text-[#3f3f3f]">
        <input type="checkbox" name="privacy-consent" required className="mt-1 h-4 w-4 shrink-0 accent-[#80b230]" />
        <span>
          I agree to the{" "}
          <Link href="/privacy-policy-terms" className="text-green underline underline-offset-2">Privacy Policy</Link>
          {" "}and{" "}
          <Link href="/refund-policy" className="text-green underline underline-offset-2">Refund Policy</Link>
          , and consent to Navalam Foundation using my details to process this donation and send a receipt.
        </span>
      </label>
      {recurring ? (
        <label className="flex items-start gap-3 font-[family-name:var(--font-inter)] text-[14px] leading-6 text-[#3f3f3f]">
          <input type="checkbox" name="recurring-consent" required className="mt-1 h-4 w-4 shrink-0 accent-[#80b230]" />
          <span>
            I understand this is a monthly commitment of the amount shown. I can ask to pause, change, or cancel it at any time by contacting the Foundation, and changes apply from the next payment.
          </span>
        </label>
      ) : null}
    </div>
  );
}

export function ReceiptNote({ recurring = false }) {
  return (
    <div className="rounded-[12px] bg-[#f3f6ee] px-5 py-4 font-[family-name:var(--font-inter)] text-[14px] leading-6 text-[#3f3f3f]">
      <strong className="font-semibold text-black">Your receipt: </strong>
      {recurring
        ? "after the first payment succeeds you will see a receipt page with your donation reference, which you can save or print. "
        : "once the payment succeeds you will see a receipt page with your donation reference, which you can save or print. "}
      For a formal or 80G acknowledgement, email the Foundation with that reference.
    </div>
  );
}

export function DonationImpactCard({ title, description, icon }) {
  return (
    <article className="flex h-full w-full max-w-[396px] items-start gap-4 rounded-[20px] bg-white px-7 py-8 shadow-[0px_4px_12px_0px_rgba(0,0,0,0.1)]">
      <span className="mt-1 text-4xl text-green" aria-hidden>{icon}</span>
      <div>
        <h3 className="font-[family-name:var(--font-poppins)] text-[21px] leading-[1.2] text-black">{title}</h3>
        <p className="mt-2 font-[family-name:var(--font-poppins)] text-[15px] font-light leading-[22px] text-[#5f5f5f]">{description}</p>
      </div>
    </article>
  );
}
