import { useCallback, useRef, useState } from "react";
import { ButtonSpinner } from "@/components/ui/Loader";
import { apiFetch } from "@/lib/api";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { ContactThankYouModal } from "@/components/sections/contact/ContactThankYouModal";
import { telHref, useSiteSettings } from "@/lib/siteSettings";

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="font-[family-name:var(--font-outfit)] text-sm leading-7 tracking-[-0.2px] text-black">
        {label}
      </span>
      {children}
    </label>
  );
}

const inputClass =
  "mt-1 h-12 w-full rounded-[10px] border border-[#c2c2c2] px-4 font-[family-name:var(--font-inter)] text-base text-[#232222] placeholder:text-[#9e9e9e] focus:outline-none focus:ring-1 focus:ring-green";

export function ContactPage() {
  const settings = useSiteSettings();
  const contactEmail = settings.contactEmail;
  const formRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  const closeModal = useCallback(() => {
    setOpen(false);
    formRef.current?.reset();
    setError("");
  }, []);

  return (
    <main className="overflow-x-hidden bg-[#fafafa]">
      <section className="mx-auto max-w-[1400px] px-6 py-12 sm:px-8 lg:px-12 lg:py-16">
        <h1 className="font-[family-name:var(--font-poppins)] text-[32px] font-medium leading-tight text-[#232222] lg:text-[60px]">
          Contact <span className="font-light text-green">Us</span>
        </h1>
        <p className="mt-4 max-w-2xl font-[family-name:var(--font-poppins)] text-[15px] font-light leading-7 text-[#555]">
          Have a question about our work, volunteering, partnerships, or ways to support us? Send us a message and we will respond as soon as we can.
        </p>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(260px,380px)] lg:gap-10">
          <div className="rounded-[30px] bg-white px-5 py-8 shadow-[0px_4px_24px_0px_rgba(0,0,0,0.06)] sm:px-8 sm:py-10">
            <h2 className="font-[family-name:var(--font-poppins)] text-[28px] leading-tight text-[#0d0d0d] sm:text-[34px]">
              Send a Message
            </h2>
              <form
                ref={formRef}
                className="mt-6 space-y-5"
                onSubmit={async (event) => {
                  event.preventDefault();
                  if (pending) return;
                  const form = new FormData(event.currentTarget);
                  setPending(true);
                  setError("");
                  try {
                    const response = await apiFetch("/api/leads", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        source: "contact",
                        name: form.get("name"),
                        email: form.get("email"),
                        phone: form.get("phone"),
                        subject: form.get("subject"),
                        message: form.get("message"),
                      }),
                      signal: AbortSignal.timeout(15000),
                    });
                    if (!response.ok) {
                      const data = await response.json().catch(() => ({}));
                      throw new Error(data.error || "Could not send your message.");
                    }
                    setOpen(true);
                  } catch (err) {
                    setError(err.name === "TimeoutError" ? "The message could not be sent just now. Please try again." : err.message);
                  } finally {
                    setPending(false);
                  }
                }}
              >
                <Field label="Full Name">
                  <input required name="name" placeholder="Enter your full name" className={inputClass} />
                </Field>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Email Address">
                    <input required type="email" name="email" placeholder="Enter your email" className={inputClass} />
                  </Field>
                  <Field label="Phone Number (optional)">
                    <input type="tel" name="phone" placeholder="Enter your phone number" className={inputClass} />
                  </Field>
                </div>
                <Field label="Subject">
                  <input required name="subject" placeholder="What is this about?" className={inputClass} />
                </Field>
                <Field label="Message">
                  <textarea
                    required
                    name="message"
                    rows={5}
                    placeholder="Write your message"
                    className={`${inputClass} h-auto py-3`}
                  />
                </Field>
                {error ? <p className="text-sm text-[#c2410c]">{error}</p> : null}
                <button
                  type="submit"
                  disabled={pending}
                  className="inline-flex h-14 w-full max-w-[240px] items-center justify-center rounded-full bg-green px-6 font-[family-name:var(--font-lato)] text-lg text-white transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-70"
                >
                  {pending ? <ButtonSpinner>Sending…</ButtonSpinner> : "Send Message"}
                </button>
              </form>
          </div>

          <aside className="grid gap-4">
            {contactEmail || settings.phone || settings.address ? (
              <article className="rounded-[24px] bg-[rgba(128,178,48,0.2)] px-6 py-7">
                {contactEmail ? (
                  <>
                    <h2 className="font-[family-name:var(--font-poppins)] text-xl text-[#232222]">Email</h2>
                    <a
                      href={`mailto:${contactEmail}`}
                      className="mt-2 block break-all font-[family-name:var(--font-poppins)] text-lg font-medium leading-7 text-[#3f6212] underline underline-offset-4 hover:text-orange"
                    >
                      {contactEmail}
                    </a>
                  </>
                ) : null}
                {settings.phone ? (
                  <>
                    <h2 className="mt-4 font-[family-name:var(--font-poppins)] text-xl text-[#232222]">Phone</h2>
                    <a href={telHref(settings.phone)} className="mt-2 block font-[family-name:var(--font-poppins)] text-base leading-7 text-[#3f6212] hover:text-orange">
                      {settings.phone}
                    </a>
                  </>
                ) : null}
                {settings.address ? (
                  <>
                    <h2 className="mt-4 font-[family-name:var(--font-poppins)] text-xl text-[#232222]">Address</h2>
                    <p className="mt-2 font-[family-name:var(--font-poppins)] text-[15px] leading-7 text-[#333]">{settings.address}</p>
                  </>
                ) : null}
              </article>
            ) : null}
            <article className="rounded-[24px] bg-white px-6 py-7 shadow-[0px_4px_24px_0px_rgba(0,0,0,0.06)]">
              <h2 className="font-[family-name:var(--font-poppins)] text-xl text-[#232222]">What to Include</h2>
              <p className="mt-2 font-[family-name:var(--font-poppins)] text-[15px] font-light leading-7 text-[#555]">
                Tell us your name, how we can contact you, and what you are enquiring about—our programmes, volunteering, donations, or partnerships.
              </p>
            </article>
            <article id="updates" className="scroll-mt-28 rounded-[24px] bg-white px-6 py-7 shadow-[0px_4px_24px_0px_rgba(0,0,0,0.06)]">
              <h2 className="font-[family-name:var(--font-poppins)] text-xl text-[#232222]">Stay Updated</h2>
              <p className="mt-2 font-[family-name:var(--font-poppins)] text-[15px] font-light leading-7 text-[#555]">
                Subscribe to receive news and programme updates.
              </p>
              <a
                href="#stay-connected"
                onClick={(event) => {
                  const target = document.getElementById("stay-connected");
                  if (!target) return;
                  event.preventDefault();
                  target.scrollIntoView({ behavior: "smooth", block: "start" });
                  target.querySelector("input")?.focus({ preventScroll: true });
                }}
                className="mt-3 inline-flex font-[family-name:var(--font-lato)] text-sm font-semibold text-orange hover:opacity-80"
              >
                Subscribe below
              </a>
            </article>
            <article className="rounded-[24px] bg-white px-6 py-7 shadow-[0px_4px_24px_0px_rgba(0,0,0,0.06)]">
              <h2 className="font-[family-name:var(--font-poppins)] text-xl text-[#232222]">Where We Work</h2>
              <p className="mt-2 font-[family-name:var(--font-poppins)] text-[15px] font-light leading-7 text-[#555]">
                {settings.city
                  ? `Navalam Foundation is based in ${settings.city} and is developing partnerships with local communities.`
                  : "Navalam Foundation is developing partnerships with local communities."}
              </p>
            </article>
          </aside>
        </div>
      </section>
      <div id="stay-connected" className="scroll-mt-28">
        <NewsletterSection />
      </div>
      <ContactThankYouModal open={open} onClose={closeModal} />
    </main>
  );
}
