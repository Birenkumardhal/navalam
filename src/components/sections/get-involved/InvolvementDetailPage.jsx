import { useState } from "react";
import { ButtonSpinner } from "@/components/ui/Loader";
import { apiFetch } from "@/lib/api";
import Link from "@/components/ui/Link";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { useSiteSettings } from "@/lib/siteSettings";

function BenefitCard({ title, description, icon }) {
  return (
    <article className="flex h-full w-full flex-col rounded-[36px] bg-white px-6 pb-7 pt-8 sm:px-7">
      <div className="mx-auto flex h-[77px] w-[77px] items-center justify-center rounded-[8px] border border-green bg-[rgba(128,178,48,0.04)] text-3xl text-green">
        {icon}
      </div>
      <h3 className="mt-6 text-center font-[family-name:var(--font-poppins)] text-[20px] font-medium leading-7 text-[#514c4c]">
        {title}
      </h3>
      <p className="mt-2 text-center font-[family-name:var(--font-poppins)] text-[15px] leading-6 text-[#6b6b6b]">
        {description}
      </p>
    </article>
  );
}

function RoleCard({ title, description, corners, icon }) {
  return (
    <article className={`flex h-full w-full flex-col bg-white px-5 py-8 sm:px-6 ${corners}`}>
      <div className="mx-auto mb-4 flex h-[72px] w-[72px] items-center justify-center text-5xl text-green">
        {icon}
      </div>
      <h3 className="text-center font-[family-name:var(--font-poppins)] text-[18px] font-medium leading-7 text-[#514c4c] sm:text-[20px]">
        {title}
      </h3>
      <p className="mt-2 text-center font-[family-name:var(--font-poppins)] text-[15px] leading-6 text-[#6b6b6b]">
        {description}
      </p>
    </article>
  );
}

const inputClass =
  "mt-1 h-12 w-full rounded-[10px] border border-[#c2c2c2] bg-white px-4 font-[family-name:var(--font-inter)] text-base text-[#232222] placeholder:text-[#9e9e9e] focus:outline-none focus:ring-1 focus:ring-green";

const labelClass = "font-[family-name:var(--font-outfit)] text-sm leading-7 tracking-[-0.2px] text-black";

/**
 * One form field. `type` can be text, email, tel, number, textarea, select or checkboxes.
 * Fields are required unless `optional` is set. The label is the key saved with the enquiry.
 */
export function FormField({ label, placeholder, type = "text", optional = false, options = [], wide = false, hint }) {
  const id = `field-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  const required = !optional;
  const caption = (
    <>
      {label}
      {optional ? <span className="text-[#8a8a8a]"> (optional)</span> : null}
    </>
  );
  let control;
  if (type === "textarea") {
    control = <textarea id={id} name={label} required={required} rows={4} placeholder={placeholder} className={`${inputClass} h-auto py-3`} />;
  } else if (type === "select") {
    control = (
      <select id={id} name={label} required={required} defaultValue="" className={inputClass}>
        <option value="" disabled>{placeholder || "Choose an option"}</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    );
  } else if (type === "checkboxes") {
    return (
      <fieldset className={wide ? "sm:col-span-2" : ""}>
        <legend className={labelClass}>{caption}</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {options.map((option) => (
            <label key={option} className="flex items-center gap-2 rounded-[10px] border border-[#e1e1e1] bg-white px-3 py-2.5 font-[family-name:var(--font-inter)] text-[15px] text-[#232222]">
              <input type="checkbox" name={label} value={option} className="h-4 w-4 accent-[#80b230]" />
              {option}
            </label>
          ))}
        </div>
        {hint ? <p className="mt-1 text-xs text-[#6b6b6b]">{hint}</p> : null}
      </fieldset>
    );
  } else {
    control = <input id={id} name={label} type={type} required={required} min={type === "number" ? 0 : undefined} placeholder={placeholder} className={inputClass} />;
  }
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className={labelClass}>{caption}</label>
      {control}
      {hint ? <p className="mt-1 text-xs text-[#6b6b6b]">{hint}</p> : null}
    </div>
  );
}

/** Reads a form into an object; repeated names (checkbox groups) are joined with commas. */
export function readForm(formElement) {
  const form = new FormData(formElement);
  const details = {};
  for (const key of new Set(form.keys())) {
    const values = form.getAll(key).map(String).filter(Boolean);
    details[key] = values.join(", ");
  }
  return details;
}

export function ConsentCheckbox({ name = "Privacy Consent", children }) {
  return (
    <label className="flex items-start gap-3 font-[family-name:var(--font-inter)] text-[14px] leading-6 text-[#3f3f3f]">
      <input type="checkbox" name={name} value="Yes" required className="mt-1 h-4 w-4 shrink-0 accent-[#80b230]" />
      <span>{children}</span>
    </label>
  );
}

export function PrivacyConsentText() {
  return (
    <>
      I agree that Navalam Foundation may store and use these details to respond to my enquiry, as described in the{" "}
      <Link href="/privacy-policy-terms" className="text-green underline underline-offset-2">Privacy Policy</Link>.
    </>
  );
}

export function InvolvementDetailPage({
  heroTitle,
  heroSubtitle,
  heroImage,
  ctaLabel,
  formId,
  whyLead,
  whyHighlight,
  whyRest = "",
  benefits,
  pathsTitle,
  pathsRest,
  pathsIntro,
  paths,
  pathsNote,
  formTitle,
  fields,
  submitLabel,
  source = "volunteer",
  extraConsent,
  formNote,
  closing,
}) {
  const settings = useSiteSettings();
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  return (
    <main className="overflow-x-hidden bg-[#fafafa]">
      <div
        className="bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(-90deg, rgba(217, 217, 217, 0) 0%, rgb(128, 178, 48) 100%), url('${heroImage}')`,
        }}
      >
        <section className="relative mx-auto flex min-h-[380px] max-w-[1400px] flex-col justify-center px-6 py-14 sm:min-h-[440px] sm:px-8 lg:min-h-[500px] lg:px-12">
          <h1 className="max-w-[740px] font-[family-name:var(--font-poppins)] text-[32px] font-medium leading-tight text-white sm:text-[44px] lg:text-[60px]">
            {heroTitle}
          </h1>
          <p className="mt-4 max-w-[560px] font-[family-name:var(--font-poppins)] text-[15px] leading-6 text-white sm:text-base">
            {heroSubtitle}
          </p>
          <Link
            href={`#${formId}`}
            className="gradient-orange mt-8 inline-flex h-11 w-fit max-w-full items-center justify-center rounded-full px-6 font-[family-name:var(--font-lato)] text-sm text-white sm:h-11 sm:px-8 sm:text-base"
          >
            {ctaLabel}
          </Link>
        </section>
      </div>

      <section className="mx-auto max-w-[1400px] px-6 py-14 sm:px-8 lg:px-12 lg:py-20">
        <h2 className="text-center font-[family-name:var(--font-poppins)] text-[32px] font-light leading-tight text-[#232222] lg:text-[45px]">
          {whyLead} <span className="font-semibold text-green">{whyHighlight}</span>
          {whyRest ? ` ${whyRest}` : ""}
        </h2>
        <div className="mt-10 grid justify-items-stretch gap-5 sm:grid-cols-2 lg:mt-14 xl:grid-cols-4">
          {benefits.map((benefit) => (
            <BenefitCard key={benefit.title} title={benefit.title} description={benefit.description} icon={benefit.icon} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 pb-14 sm:px-8 lg:px-12 lg:pb-20">
        <div className="rounded-[15px] bg-[rgba(128,178,48,0.2)] px-4 py-10 sm:px-6 sm:py-12 lg:px-10 lg:py-16">
          <div className="grid items-start gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(320px,0.95fr)] xl:gap-12">
            <div>
              <h2 className="font-[family-name:var(--font-poppins)] text-[32px] leading-tight text-[#0d0d0d] lg:text-[45px]">
                <span className="font-normal">{pathsTitle}</span> <span className="font-light text-black">{pathsRest}</span>
              </h2>
              {pathsIntro ? (
                <p className="mt-4 max-w-xl font-[family-name:var(--font-poppins)] text-lg leading-7 text-[#555] sm:text-xl">{pathsIntro}</p>
              ) : null}
              <div className="mt-8 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2">
                {paths.map((path) => (
                  <RoleCard key={path.title} title={path.title} description={path.description} corners={path.corners} icon={path.icon} />
                ))}
              </div>
              {pathsNote ? (
                <p className="mt-6 rounded-2xl bg-white/70 px-5 py-4 font-[family-name:var(--font-poppins)] text-[15px] leading-6 text-[#3f3f3f]">{pathsNote}</p>
              ) : null}
            </div>

            <div
              id={formId}
              className="w-full scroll-mt-24 rounded-[30px] bg-white px-5 py-8 shadow-[0px_4px_24px_0px_rgba(0,0,0,0.06)] sm:px-8 sm:py-10 lg:px-12 lg:py-14"
            >
              <h2 className="text-center font-[family-name:var(--font-poppins)] text-[28px] leading-tight text-[#0d0d0d] sm:text-[34px] lg:text-[40px]">
                {formTitle}
              </h2>
              {submitted ? (
                <p role="status" className="mt-8 text-center font-[family-name:var(--font-poppins)] text-base leading-7 text-[#232222] sm:text-lg">
                  Thank you. We have received your details and will reply at the email address you shared.
                </p>
              ) : (
                <form
                  className="mt-8 space-y-5"
                  onSubmit={async (event) => {
                    event.preventDefault();
                    if (pending) return;
                    const formElement = event.currentTarget;
                    const missingGroup = fields.find(
                      (field) => field.type === "checkboxes" && !field.optional && !new FormData(formElement).getAll(field.label).length,
                    );
                    if (missingGroup) {
                      setError(`Choose at least one option for ${missingGroup.label}.`);
                      return;
                    }
                    const details = readForm(formElement);
                    setError("");
                    setPending(true);
                    try {
                      const response = await apiFetch("/api/leads", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ source, details }),
                      });
                      if (!response.ok) {
                        const data = await response.json().catch(() => ({}));
                        throw new Error(data.error || "Could not send your details.");
                      }
                      setSubmitted(true);
                    } catch (err) {
                      setError(err.message);
                    } finally {
                      setPending(false);
                    }
                  }}
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    {fields.map((field) => (
                      <FormField key={field.label} {...field} />
                    ))}
                  </div>
                  <div className="space-y-3 pt-1">
                    <ConsentCheckbox>
                      <PrivacyConsentText />
                    </ConsentCheckbox>
                    {extraConsent ? <ConsentCheckbox name={extraConsent.name}>{extraConsent.text}</ConsentCheckbox> : null}
                  </div>
                  {error ? <p role="alert" className="text-center text-sm text-[#c2410c]">{error}</p> : null}
                  <div className="flex justify-center pt-2">
                    <button
                      type="submit"
                      disabled={pending}
                      className="inline-flex min-h-14 w-full max-w-[340px] items-center justify-center rounded-full bg-green px-6 py-3 font-[family-name:var(--font-lato)] text-lg text-white transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-70"
                    >
                      {pending ? <ButtonSpinner>Sending…</ButtonSpinner> : submitLabel}
                    </button>
                  </div>
                  {formNote ? (
                    <p className="text-center font-[family-name:var(--font-poppins)] text-[14px] leading-6 text-[#555]">{formNote}</p>
                  ) : null}
                </form>
              )}
              {settings.contactEmail ? (
                <p className="mt-6 text-center font-[family-name:var(--font-poppins)] text-[15px] leading-7 text-[#555]">
                  Questions? Email{" "}
                  <a className="break-all text-green underline underline-offset-2" href={`mailto:${settings.contactEmail}`}>
                    {settings.contactEmail}
                  </a>
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {closing ? (
        <section className="mx-auto max-w-[1400px] px-6 pb-16 sm:px-8 lg:px-12 lg:pb-20">
          <div className="rounded-[28px] bg-[linear-gradient(120deg,#f3f9ea_0%,#fff7ea_100%)] px-6 py-12 text-center sm:px-10 lg:py-16">
            <h2 className="font-[family-name:var(--font-poppins)] text-[30px] font-light leading-tight text-[#232222] lg:text-[42px]">
              {closing.title}
            </h2>
            <p className="mx-auto mt-4 max-w-3xl font-[family-name:var(--font-poppins)] text-[16px] leading-7 text-[#3f3f3f]">
              {closing.body}
            </p>
            {closing.ctaLabel ? (
              <Link
                href={closing.ctaHref || `#${formId}`}
                className="gradient-orange mt-6 inline-flex h-11 items-center justify-center rounded-full px-8 font-[family-name:var(--font-lato)] text-base text-white"
              >
                {closing.ctaLabel}
              </Link>
            ) : null}
          </div>
        </section>
      ) : null}

      <NewsletterSection />
    </main>
  );
}
