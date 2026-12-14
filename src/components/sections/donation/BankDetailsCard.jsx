import { useState } from "react";
import { FaCheck, FaRegCopy } from "react-icons/fa6";
import Link from "@/components/ui/Link";
import { useSiteSettings } from "@/lib/siteSettings";

/** Bank and UPI details come from Admin → Settings → Bank details. Nothing is shown until they are filled in. */
export function BankDetailsCard() {
  const settings = useSiteSettings();
  const [copied, setCopied] = useState("");

  const fields = [
    { label: "Account Name", value: settings.bankAccountName },
    { label: "Bank Name", value: settings.bankName },
    { label: "Account Number", value: settings.bankAccountNumber },
    { label: "IFSC Code", value: settings.bankIfsc },
    { label: "Branch", value: settings.bankBranch },
    { label: "UPI ID", value: settings.upiId },
  ].filter((field) => field.value);

  async function copy(key, text) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      window.setTimeout(() => setCopied(""), 2000);
    } catch {
      setCopied("");
    }
  }

  if (!fields.length) {
    return (
      <div className="text-center">
        <h2 className="font-[family-name:var(--font-poppins)] text-[24px] text-black">Bank details are being verified</h2>
        <p className="mx-auto mt-3 max-w-[560px] font-[family-name:var(--font-poppins)] text-[15px] font-light leading-[24px] text-[#3f3f3f]">
          We will publish the Foundation’s verified account details here shortly. Until then, please{" "}
          <Link href="/contact" className="text-[#3f6212] underline underline-offset-2">contact us</Link>{" "}
          for transfer details, or donate online.
        </p>
        <Link
          href="/donate/one-time"
          className="mt-6 gradient-orange inline-flex h-11 items-center justify-center rounded-full px-8 font-[family-name:var(--font-lato)] text-base text-white"
        >
          Donate Online
        </Link>
      </div>
    );
  }

  const allText = fields.map((field) => `${field.label}: ${field.value}`).join("\n");

  return (
    <div className={`grid gap-10 ${settings.upiQr ? "lg:grid-cols-[minmax(0,1fr)_237px] lg:gap-x-[65px]" : ""} lg:items-start`}>
      <div>
        <dl className="divide-y divide-[#ececec]">
          {fields.map((field) => (
            <div key={field.label} className="grid gap-1 py-3 sm:grid-cols-[180px_1fr_auto] sm:items-center sm:gap-6">
              <dt className="font-[family-name:var(--font-poppins)] text-[15px] text-[#6b6b6b]">{field.label}</dt>
              <dd className="break-all font-[family-name:var(--font-poppins)] text-[18px] text-black">{field.value}</dd>
              <button
                type="button"
                onClick={() => copy(field.label, field.value)}
                className="inline-flex w-fit cursor-pointer items-center gap-1.5 text-[13px] text-[#3f6212] hover:underline"
                aria-label={`Copy ${field.label}`}
              >
                {copied === field.label ? <FaCheck aria-hidden /> : <FaRegCopy aria-hidden />}
                {copied === field.label ? "Copied" : "Copy"}
              </button>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => copy("all", allText)}
            className="gradient-orange inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-8 font-[family-name:var(--font-lato)] text-base text-white"
          >
            {copied === "all" ? <FaCheck aria-hidden /> : <FaRegCopy aria-hidden />}
            {copied === "all" ? "Copied" : "Copy Bank Details"}
          </button>
          <p className="text-[14px] font-medium text-[#9a3412]">Please verify the details before transferring funds.</p>
        </div>
      </div>

      {settings.upiQr ? (
        <figure className="mx-auto flex w-full max-w-[237px] flex-col items-center lg:mx-0">
          <div className="h-[237px] w-[237px] overflow-hidden rounded-[24px] border border-[#d4d4d4] bg-white p-2">
            <img src={settings.upiQr} alt="UPI QR code for donations to the Foundation" className="h-full w-full object-contain" />
          </div>
          <figcaption className="mt-4 text-center font-[family-name:var(--font-poppins)] text-[14px] leading-5 text-[#3f3f3f]">
            Scan with any UPI app. Check that the name shown in your app is <strong className="font-medium">{settings.bankAccountName || settings.legalName}</strong> before you pay.
          </figcaption>
        </figure>
      ) : null}
    </div>
  );
}
