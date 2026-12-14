import Link from "@/components/ui/Link";
import { telHref, useSiteSettings } from "@/lib/siteSettings";

function Row({ label, children }) {
  return (
    <div className="grid gap-0.5 sm:grid-cols-[170px_1fr] sm:gap-3">
      <dt className="font-[family-name:var(--font-lato)] text-[13px] font-semibold uppercase tracking-wide text-[#6b7280]">{label}</dt>
      <dd className="font-[family-name:var(--font-poppins)] text-[15px] leading-6 text-[#232222]">{children}</dd>
    </div>
  );
}

/**
 * Who you are giving to, how receipts work, which gateway processes the payment,
 * and where the refund terms are. Values come from Admin → Settings; empty ones are hidden.
 */
export function DonationTrustPanel({ compact = false, showGateway = true, className = "" }) {
  const settings = useSiteSettings();
  return (
    <aside
      aria-label="About this donation"
      className={`rounded-[24px] border border-[#e3ecd5] bg-white p-6 shadow-[0px_4px_24px_0px_rgba(0,0,0,0.05)] sm:p-7 ${className}`}
    >
      <h2 className="font-[family-name:var(--font-poppins)] text-[22px] font-medium text-[#232222]">Who you are giving to</h2>
      <dl className="mt-4 space-y-3">
        <Row label="Registered name">{settings.legalName}</Row>
        {settings.registrationNumber ? <Row label="Registration no.">{settings.registrationNumber}</Row> : null}
        {settings.pan ? <Row label="PAN">{settings.pan}</Row> : null}
        {settings.taxExemption ? <Row label="Tax benefit (80G)">{settings.taxExemption}</Row> : null}
        {settings.address ? <Row label="Address">{settings.address}</Row> : null}
        {settings.phone ? (
          <Row label="Phone">
            <a href={telHref(settings.phone)} className="text-[#3f6212] hover:underline">{settings.phone}</a>
          </Row>
        ) : null}
        {settings.contactEmail ? (
          <Row label="Email">
            <a href={`mailto:${settings.contactEmail}`} className="break-all text-[#3f6212] hover:underline">{settings.contactEmail}</a>
          </Row>
        ) : null}
        {showGateway && settings.paymentGateway ? (
          <Row label="Payments">Processed securely by {settings.paymentGateway}. We never see or store your card or bank login details.</Row>
        ) : null}
      </dl>
      {!compact ? (
        <div className="mt-5 space-y-3 border-t border-[#eef2e8] pt-5 font-[family-name:var(--font-poppins)] text-[14px] leading-6 text-[#3f3f3f]">
          <p>
            <span className="font-semibold text-[#232222]">Receipts: </span>
            After a successful online payment you see a receipt page with the amount, cause, date, and transaction reference, which you can save or print. For a formal acknowledgement{settings.taxExemption ? " or an 80G receipt" : ""}, email us with that reference.
          </p>
          <p>
            <span className="font-semibold text-[#232222]">Refunds and cancellations: </span>
            If a donation was made in error, contact us within 7 days. Read the full{" "}
            <Link href="/refund-policy" className="text-green underline underline-offset-2">Refund Policy</Link>
            {" "}and{" "}
            <Link href="/privacy-policy-terms" className="text-green underline underline-offset-2">Privacy Policy</Link>.
          </p>
        </div>
      ) : null}
    </aside>
  );
}
