import { useState } from "react";
import { ButtonSpinner } from "@/components/ui/Loader";
import { apiFetch } from "@/lib/api";
import {
  FaBook,
  FaBoxOpen,
  FaCalendarCheck,
  FaCheck,
  FaCircleInfo,
  FaClipboardList,
  FaShirt,
  FaWheatAwn,
} from "react-icons/fa6";
import Image from "@/components/ui/Image";
import Link from "@/components/ui/Link";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import {
  ConsentCheckbox,
  FormField,
  PrivacyConsentText,
  readForm,
} from "@/components/sections/get-involved/InvolvementDetailPage";
import { inputClass, labelClass } from "./DonationFormParts";

const donateCards = [
  {
    title: "Food Supplies",
    description: "Packaged, unopened food items such as rice, pulses, and oil, subject to current needs and acceptance guidelines.",
    icon: <FaWheatAwn />,
  },
  {
    title: "Clothing",
    description: "Clean, good-condition clothing, sorted and packed according to current needs.",
    icon: <FaShirt />,
  },
  {
    title: "Books and Stationery",
    description: "New or gently used books, notebooks, and stationery suitable for children’s learning.",
    icon: <FaBook />,
  },
];

const categories = [...donateCards.map((card) => card.title), "Professional Skills", "Other"];

const handoverOptions = [
  "Drop-off at an agreed location",
  "Collection, if available",
  "Courier or delivery",
  "I am not sure—please advise",
];

const steps = [
  {
    title: "1. Tell Us What You Can Give",
    description: "Choose a category and tell us how to contact you.",
    icon: <FaClipboardList />,
  },
  {
    title: "2. We Review and Confirm",
    description: "We check whether the contribution matches a current need and agree on a safe drop-off or collection arrangement.",
    icon: <FaCalendarCheck />,
  },
  {
    title: "3. Support Is Directed Responsibly",
    description: "Accepted items are recorded and directed to an appropriate programme or community partner where possible.",
    icon: <FaBoxOpen />,
  },
];

function Note({ children, className = "" }) {
  return (
    <p className={`flex items-start gap-3 rounded-[12px] bg-[#fff7ea] px-4 py-3 font-[family-name:var(--font-inter)] text-[14px] leading-6 text-[#6b3f05] ${className}`}>
      <FaCircleInfo className="mt-1 shrink-0" aria-hidden />
      <span>{children}</span>
    </p>
  );
}

function DonateCategoryCard({ title, description, icon, selected, onChoose }) {
  return (
    <article
      className={`flex h-full w-full max-w-[396px] flex-col items-center rounded-[37px] bg-white px-8 pb-10 pt-8 shadow-[0px_4px_12px_0px_rgba(0,0,0,0.1)] transition ${
        selected ? "ring-2 ring-green" : ""
      }`}
    >
      <span className="flex h-[90px] w-[90px] items-center justify-center rounded-full bg-[#f3f6ee] text-[40px] text-green" aria-hidden>
        {icon}
      </span>
      <h3 className="mt-5 text-center font-[family-name:var(--font-poppins)] text-[24px] leading-[1.3] text-green">{title}</h3>
      <p className="mt-3 max-w-[282px] flex-1 text-center font-[family-name:var(--font-poppins)] text-[15px] font-light leading-[23px] text-[#232222]">
        {description}
      </p>
      <button
        type="button"
        onClick={onChoose}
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
          "Offer Support"
        )}
      </button>
    </article>
  );
}

function HowItWorksStep({ title, description, icon }) {
  return (
    <div className="flex flex-1 items-start gap-5 px-6 py-8 lg:px-8">
      <span className="text-4xl text-green" aria-hidden>{icon}</span>
      <div>
        <h3 className="font-[family-name:var(--font-poppins)] text-[20px] leading-[1.25] text-black">{title}</h3>
        <p className="mt-2 font-[family-name:var(--font-poppins)] text-[15px] font-light leading-[22px] text-[#5f5f5f]">{description}</p>
      </div>
    </div>
  );
}

export function InKindSupportPage() {
  const [category, setCategory] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  function chooseCategory(title) {
    setCategory(title);
    setSubmitted(false);
    document.getElementById("donation-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const details = readForm(event.currentTarget);
    setError("");
    setPending(true);
    try {
      const response = await apiFetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: "in-kind", subject: category, details }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Could not send your offer.");
      }
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="overflow-x-hidden bg-[#fafafa]">
      <section className="bg-[#f1f1f1]">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-[27px] py-16 lg:grid-cols-[minmax(0,560px)_minmax(0,448px)] lg:justify-between lg:gap-x-[43px] lg:px-[50px] lg:py-[54px]">
          <div>
            <h1 className="font-[family-name:var(--font-poppins)] text-[32px] font-medium leading-[1.1] text-black lg:text-[60px] lg:leading-[61px]">
              In-kind Support
            </h1>
            <p className="mt-4 font-[family-name:var(--font-poppins)] text-[17px] font-light leading-[28px] text-black lg:text-[18px]">
              Offer approved items, supplies, or professional skills. Tell us what you would like to contribute, and we will confirm whether it matches a current need and how to hand it over.
            </p>
            <Note className="mt-5">
              Please contact us before sending any items. We accept contributions based on current needs, safety, storage, and distribution capacity.
            </Note>
            <Link
              href="#donation-form"
              className="mt-6 gradient-orange inline-flex h-11 items-center justify-center rounded-full px-8 font-[family-name:var(--font-lato)] text-base text-white"
            >
              Offer Support
            </Link>
          </div>

          <div className="relative mx-auto h-[311px] w-full max-w-[448px] sm:h-[425px]">
            <div className="absolute right-0 top-0 h-[311px] w-full max-w-[390px] overflow-hidden rounded-t-[151px] sm:h-[425px] sm:rounded-t-[200px]">
              <Image src="/images/in-kind-support/hero-large.png" alt="Donation box with clothes and shoes" fill className="object-cover" sizes="488px" priority />
            </div>
            <div className="absolute bottom-0 left-0 z-10 h-[185px] w-[168px] overflow-hidden rounded-t-[118px] shadow-[0px_4px_10px_0px_rgba(0,0,0,0.25)] sm:h-[274px] sm:w-[233px] sm:rounded-t-[200px]">
              <Image src="/images/in-kind-support/hero-small.png" alt="Hands holding tools and a hard hat" fill className="object-cover" sizes="291px" />
            </div>
          </div>
        </div>
      </section>

      <section id="what-you-can-donate" className="mx-auto max-w-[1400px] px-[27px] py-16 lg:px-[46px] lg:py-[84px]">
        <h2 className="text-center font-[family-name:var(--font-poppins)] text-[34px] leading-[1.1] lg:text-[45px] lg:leading-[50px]">
          <span className="text-black">What You Can</span>
          <span className="text-green"> Contribute</span>
        </h2>
        <div className="mt-12 grid justify-items-center gap-8 md:grid-cols-2 xl:grid-cols-3 xl:gap-x-[43px] lg:mt-[65px]">
          {donateCards.map((card) => (
            <DonateCategoryCard key={card.title} {...card} selected={category === card.title} onChoose={() => chooseCategory(card.title)} />
          ))}
        </div>
      </section>

      <section className="bg-[#f1f1f1] py-16 lg:py-[84px]">
        <div className="mx-auto max-w-[1400px] px-[27px] lg:px-[50px]">
          <h2 className="text-center font-[family-name:var(--font-poppins)] text-[34px] leading-[1.1] lg:text-[45px] lg:leading-[61px]">
            <span className="text-black">How It</span>
            <span className="text-green"> Works</span>
          </h2>
          <div className="mx-auto mt-12 w-full max-w-[1211px] overflow-hidden rounded-[20px] border border-green bg-white lg:mt-[65px]">
            <div className="flex flex-col lg:flex-row">
              {steps.map((step, index) => (
                <div key={step.title} className="contents">
                  {index > 0 ? <div className="h-px bg-green lg:h-auto lg:w-px" /> : null}
                  <HowItWorksStep {...step} />
                </div>
              ))}
            </div>
          </div>
          <Note className="mx-auto mt-6 max-w-[1211px] justify-center">
            Please do not send or drop off items before receiving confirmation.
          </Note>
        </div>
      </section>

      <section id="donation-form" className="mx-auto max-w-[820px] scroll-mt-28 px-[27px] py-16 lg:px-8 lg:py-[84px]">
        <h2 className="text-center font-[family-name:var(--font-poppins)] text-[34px] leading-[1.1] text-[#232222] lg:text-[45px]">
          Offer <span className="text-green">In-kind Support</span>
        </h2>
        {submitted ? (
          <div className="mt-8 rounded-[24px] bg-white px-6 py-10 text-center shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)]">
            <p className="font-[family-name:var(--font-poppins)] text-lg leading-8 text-[#232222]">
              Thank you. We have received your offer of {category.toLowerCase()} and will reply to confirm whether it matches a current need and how to hand it over.
            </p>
            <p className="mt-3 text-sm text-[#6b6b6b]">Please wait for our confirmation before sending or dropping off any items.</p>
          </div>
        ) : (
          <form className="mt-8 rounded-[24px] bg-white px-6 py-8 shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)] sm:px-8" onSubmit={handleSubmit}>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="inkind-category" className={labelClass}>What would you like to contribute?</label>
                <select
                  id="inkind-category"
                  name="What would you like to contribute?"
                  required
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className={inputClass}
                >
                  <option value="" disabled>Choose a category</option>
                  {categories.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>
              <FormField label="Full Name" placeholder="Enter your full name" />
              <FormField label="Email Address" type="email" placeholder="Enter your email address" />
              <FormField label="Phone Number" type="tel" placeholder="Enter your phone number" optional />
              <FormField label="City or Location" placeholder="Where are the items or where are you based?" />
              <FormField label="Quantity and Condition" placeholder="For example: 20 notebooks, new" wide />
              <FormField label="Preferred Handover Method" type="select" options={handoverOptions} placeholder="Choose a handover method" wide />
              <FormField label="Contribution Details" type="textarea" placeholder="Describe the items or the skill you would like to offer" wide />
              <FormField label="Additional Notes" type="textarea" placeholder="Anything else we should know" optional wide />
            </div>
            <div className="mt-5">
              <ConsentCheckbox>
                <PrivacyConsentText />
              </ConsentCheckbox>
            </div>
            {error ? <p className="mt-4 text-center text-sm text-orange" role="alert">{error}</p> : null}
            <div className="mt-6 flex flex-col items-center gap-3">
              <button
                type="submit"
                disabled={pending}
                className="gradient-orange inline-flex h-12 cursor-pointer items-center justify-center rounded-full px-10 font-[family-name:var(--font-lato)] text-base text-white disabled:opacity-60"
              >
                {pending ? <ButtonSpinner>Sending…</ButtonSpinner> : "Send Offer"}
              </button>
              <p className="max-w-md text-center text-[13px] leading-5 text-[#6b6b6b]">
                Please wait for confirmation before sending or dropping off any items. We accept contributions based on current needs and capacity.
              </p>
            </div>
          </form>
        )}
      </section>

      <NewsletterSection />
    </main>
  );
}
