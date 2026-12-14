import { useRef, useState } from "react";
import { ButtonSpinner } from "@/components/ui/Loader";
import Link from "@/components/ui/Link";
import { NewsletterThankYouModal } from "@/components/sections/NewsletterThankYouModal";
import { subscribeToNewsletter } from "@/lib/newsletter";
import { FaFacebookF, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa6";

export function NewsletterSection() {
  const formRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  function closeModal() {
    setOpen(false);
    formRef.current?.reset();
    setError("");
    setNotice("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (pending) return;
    const form = new FormData(event.currentTarget);
    setPending(true);
    setError("");
    setNotice("");
    const result = await subscribeToNewsletter({
      source: "newsletter",
      name: form.get("name"),
      email: form.get("email"),
    });
    setPending(false);
    if (result.duplicate) {
      setNotice("You are already subscribed!");
      return;
    }
    if (!result.ok) {
      setError(result.error || "Enter a valid name and email address.");
      return;
    }
    setOpen(true);
  }

  return (
    <div className="bg-[rgba(247,183,13,0.1)]">
    <section className="lg:items-center mx-auto max-w-[1400px] px-6 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-6  lg:flex-row lg:items-center lg:gap-8 lg:px-8">
        <div className="shrink-0">
          <h3 className="font-[family-name:var(--font-poppins)] text-[24px] font-medium capitalize leading-[28.8px] text-footer-blue">
            Get Our Latest
            <br />
            News and Updates
          </h3>
        </div>

        <form
          ref={formRef}
          className="flex w-full max-w-auto flex-col gap-3 sm:flex-row sm:items-center"
          onSubmit={handleSubmit}
          noValidate
        >
          <input
            required
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Name"
            aria-label="Name"
            onChange={() => {
              setError("");
              setNotice("");
            }}
            className="h-[50px] w-full rounded-full bg-white px-5 font-[family-name:var(--font-lato)] text-[14px] leading-[17px] text-[#232222] outline-none placeholder:text-[#6f6f6f] focus:ring-2 focus:ring-yellow/70 sm:w-[250px]"
          />
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            placeholder="E-mail"
            aria-label="Email"
            onChange={() => {
              setError("");
              setNotice("");
            }}
            className="h-[50px] w-full rounded-full bg-white px-5 font-[family-name:var(--font-lato)] text-[14px] leading-[17px] text-[#232222] outline-none placeholder:text-[#6f6f6f] focus:ring-2 focus:ring-yellow/70 sm:w-[250px]"
          />
          <button
            type="submit"
            disabled={pending}
            className="h-[50px] w-full cursor-pointer rounded-full bg-yellow px-8 font-[family-name:var(--font-poppins)] text-[14px] font-semibold capitalize leading-[14px] text-white disabled:cursor-wait disabled:opacity-70 sm:w-[171.63px]"
          >
            {pending ? <ButtonSpinner>Subscribing</ButtonSpinner> : "Subscribe"}
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-[family-name:var(--font-manrope)] text-[18px] font-bold leading-[21.6px] text-yellow">
            Follow Us:
          </span>
          <div className="flex gap-3">
            {["facebook", "twitter", "instagram", "linkedin"].map((social) => (
              <Link key={social} href="/contact#updates" aria-label={`${social} updates`} className="flex h-[45px] w-[45px] items-center justify-center rounded-full bg-yellow text-white">
                <SocialIcon name={social} />
              </Link>
            ))}
          </div>
        </div>
      </div>
      {error || notice ? (
        <p role="status" className={`mx-auto mt-4 max-w-[1400px] px-5 font-[family-name:var(--font-poppins)] text-sm sm:px-6 lg:px-8 ${notice ? "text-[#183354]" : "text-[#b42318]"}`}>
          {notice || error}
        </p>
      ) : null}
      <NewsletterThankYouModal open={open} onClose={closeModal} />
    </section>
    </div>
  );
}

function SocialIcon({ name }) {
  const icons = {
    facebook: <FaFacebookF />,
    twitter: <FaTwitter />,
    instagram: <FaInstagram />,
    linkedin: <FaLinkedin />,
  };
  return (
    <span className="font-[family-name:var(--font-manrope)] text-[12px] font-extrabold uppercase leading-none">
      {icons[name] ?? "•"}
    </span>
  );
}
