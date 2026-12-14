import { useEffect, useState } from "react";
import Image from "@/components/ui/Image";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { Button } from "@/components/ui/Button";

const introText =
  "Navalam Foundation is guided by people who stay close to the communities we serve. The founder provides direction, while programme guidance helps keep our work practical. Community advisers bring local knowledge to decisions, and trustees help ensure that donations, partnerships, and programmes remain transparent and accountable.";

const leadershipProfiles = [
  {
    name: "Balaji Selvamani",
    role: "Founder and Managing Trustee",
    portrait: "/images/leadership/founder-portrait.png",
    bio: "Balaji Selvamani founded Navalam Foundation to help families access education, healthcare, nutrition, and community support close to home. He works with volunteers and local partners to keep the organisation’s work practical, transparent, and rooted in the neighbourhoods it serves.",
  },
  {
    name: "Programme Guidance",
    role: "Education, health, and nutrition",
    bio: "Programme guidance reviews how learning sessions, health activities, and food support are planned. Each activity needs a clear purpose, a local partner, and follow-up so support does not end at the first visit.",
  },
  {
    name: "Community Advisers",
    role: "Local partnership",
    bio: "Community advisers speak for the neighbourhoods where our programmes run. They help the Foundation hear what families need and flag when a plan should change to fit local life.",
  },
  {
    name: "Trustee Stewardship",
    role: "Accountability",
    bio: "Trustee stewardship looks after funds, partnerships, and the Foundation’s public commitments. It asks whether each programme is careful with resources and honest about what it can deliver.",
  },
];

const trusteeFeatures = [
  {
    title: "Governance Oversight",
    description: "Trustees provide oversight to ensure that programmes, spending, and volunteer activities remain aligned with the Foundation’s purpose.",
    align: "left",
  },
  {
    title: "Responsible Growth",
    description: "They support growth when communities are ready and the Foundation has the capacity to deliver responsibly.",
    align: "right",
  },
  {
    title: "Strategic Direction",
    description: "Trustees set priorities across education, health, nutrition, environmental action, and partnerships, and review them as community needs change.",
    align: "left",
  },
  {
    title: "Community Representation",
    description: "They represent Navalam Foundation to partners and donors and bring community feedback to trustee discussions.",
    align: "right",
  },
];

function ProfileDialog({ name, role, bio, portrait, onClose }) {
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4 sm:items-center"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="leader-dialog-title"
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        {portrait ? (
          <div className="relative h-56 w-full overflow-hidden rounded-xl">
            <Image src={portrait} alt="" fill className="object-cover object-[center_20%]" sizes="400px" />
          </div>
        ) : null}
        <h3
          id="leader-dialog-title"
          className="mt-5 font-[family-name:var(--font-poppins)] text-[28px] font-light leading-[1.2] text-green"
        >
          {name}
        </h3>
        {role ? (
          <p className="mt-1 font-[family-name:var(--font-lato)] text-lg text-[#525252]">{role}</p>
        ) : null}
        <p className="mt-4 font-[family-name:var(--font-poppins)] text-[15px] font-light leading-7 text-[#232222]">
          {bio}
        </p>
        <div className="mt-6">
          {/* <Button type="button" variant="outline-orange" size="md" onClick={onClose}>
            Close
          </Button> */}
          <button
            type="button"
            onClick={onClose}
            className="gradient-orange inline-flex h-11 items-center justify-center rounded-full px-6 font-[family-name:var(--font-lato)] text-sm text-white sm:h-11 sm:px-8 sm:text-base"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

function LeadershipCard({ name, role, bio, portrait, onReadMore }) {
  return (
    <article className="flex w-full flex-col gap-6 bg-[#fafafa] p-5 shadow-[0px_4px_10px_0px_rgba(0,0,0,0.25)] sm:flex-row sm:items-start sm:gap-8 sm:p-8">
      {portrait ? (
        <div className="relative mx-auto h-56 w-full max-w-[320px] shrink-0 overflow-hidden shadow-[3px_4px_21.1px_0px_rgba(0,0,0,0.2)] sm:mx-0 sm:h-[260px] sm:w-[280px]">
          <Image src={portrait} alt={name} fill className="object-cover object-[center_20%]" sizes="320px" />
        </div>
      ) : (
        <div className="mx-auto flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-[rgba(128,178,48,0.12)] font-[family-name:var(--font-poppins)] text-3xl font-light text-green sm:mx-0" aria-hidden>
          {name.split(" ").map((word) => word[0]).join("").slice(0, 2)}
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="font-[family-name:var(--font-poppins)] text-[28px] font-light leading-[1.2] text-green sm:text-[34px]">
          {name}
        </h3>
        {role ? (
          <p className="mt-1 font-[family-name:var(--font-lato)] text-lg leading-normal text-[#525252]">
            {role}
          </p>
        ) : null}
        <p className="mt-4 font-[family-name:var(--font-poppins)] text-[15px] font-light leading-7 text-[#232222] sm:text-base">
          {bio}
        </p>
        <div className="mt-5">
          {/* <Button type="button" variant="outline-orange" size="md" onClick={onReadMore}>
            Read More
          </Button> */}
          <button
            type="button"
            onClick={onReadMore}
            className="gradient-orange inline-flex h-11 items-center justify-center rounded-full px-6 font-[family-name:var(--font-lato)] text-sm text-white sm:h-11 sm:px-8 sm:text-base"
          >
            Read More
          </button>
        </div>
      </div>
    </article>
  );
}

function TrusteeIcon() {
  return (
    <div className="relative h-[84px] w-[84px] shrink-0 sm:h-[110px] sm:w-[110px] lg:h-[140px] lg:w-[140px]">
      <Image src="/images/leadership/trustees-green-circle.svg" alt="" fill className="object-contain" />
      <div className="absolute inset-0 flex items-center justify-center">
        <Image
          src="/images/leadership/trustees-corner-icon.png"
          alt=""
          width={119}
          height={119}
          className="h-12 w-12 object-contain sm:h-16 sm:w-16 lg:h-20 lg:w-20"
        />
      </div>
    </div>
  );
}

function TrusteeFeature({ title, description, align }) {
  const isRight = align === "right";
  return (
    <div
      className={`flex w-full min-w-0 items-center gap-4 text-left sm:gap-6 ${
        isRight ? "lg:flex-row-reverse lg:text-right" : ""
      }`}
    >
      <TrusteeIcon />
      <div className="min-w-0 flex-1">
        <h3 className="font-[family-name:var(--font-poppins)] text-[22px] font-light leading-[1.2] text-[#514c4c] sm:text-[26px] lg:text-[30px]">
          {title}
        </h3>
        <p className="mt-2 font-[family-name:var(--font-poppins)] text-[15px] font-light leading-6 text-[#232222] sm:text-base">
          {description}
        </p>
      </div>
    </div>
  );
}

export function LeadershipPage() {
  const [activeProfile, setActiveProfile] = useState(null);

  return (
    <main className="overflow-x-hidden bg-white">
      <section className="relative">
        <div className="relative mx-auto h-[240px] w-full max-w-[1400px] overflow-hidden sm:h-[340px] lg:h-[420px] xl:h-[460px]">
          <Image
            src="/images/leadership/hero-image.png"
            alt="Children in school uniforms cheering"
            fill
            className="object-cover object-center"
            sizes="1400px"
            priority
          />
        </div>
        <div className="relative mx-auto max-w-[1400px] px-5 pt-8 text-center sm:px-6 sm:pt-10 lg:px-8 xl:absolute xl:inset-x-0 xl:bottom-8 xl:pt-0">
          <h1 className="text-balance font-[family-name:var(--font-poppins)] text-[32px] font-light leading-[1.2] sm:text-[44px] lg:text-[56px]">
            <span className="text-[#545e69]">Founder and</span>{" "}
            <span className="text-green">Managing Trustee</span>
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex justify-center">
          <Button
            type="button"
            onClick={() => {
              document.getElementById("leadership-intro")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }}
          >
            Introduction
          </Button>
        </div>
        <p
          id="leadership-intro"
          className="mx-auto mt-8 max-w-[1160px] scroll-mt-28 font-[family-name:var(--font-poppins)] text-[15px] font-light leading-7 text-[#8d8d8d] sm:text-base lg:mt-10 lg:text-lg lg:leading-8"
        >
          {introText}
        </p>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="flex flex-col gap-8 lg:gap-10">
          {leadershipProfiles.map((profile, index) => (
            <LeadershipCard
              key={profile.name}
              name={profile.name}
              role={profile.role}
              bio={profile.bio}
              portrait={profile.portrait}
              onReadMore={() => setActiveProfile(index)}
            />
          ))}
        </div>
      </section>

      <section id="leadership-trustees" className="scroll-mt-24 bg-[rgba(247,183,13,0.04)] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8">
          <h2 className="text-center font-[family-name:var(--font-poppins)] text-[32px] font-light leading-[1.2] sm:text-[40px] lg:text-[48px]">
            <span className="text-[#514c4c]">Our</span>{" "}
            <span className="text-green">Trustees</span>
          </h2>

          <div className="mx-auto mt-10 flex justify-center lg:mt-12">
            <div className="relative h-[168px] w-[168px] sm:h-[200px] sm:w-[200px] lg:h-[230px] lg:w-[230px]">
              <Image src="/images/leadership/trustees-orange-circle.svg" alt="" fill className="object-contain" />
              <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
                <Image
                  src="/images/leadership/trustees-center-icon.png"
                  alt=""
                  width={160}
                  height={160}
                  className="h-14 w-16 -rotate-[29.56deg] object-contain sm:h-16 sm:w-20 lg:h-20 lg:w-28"
                />
                <p className="mt-1 font-[family-name:var(--font-poppins)] text-xl leading-none text-white sm:text-2xl">
                  Trustees
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 grid min-w-0 gap-8 sm:gap-10 lg:mt-12 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-12">
            {trusteeFeatures.map((feature) => (
              <TrusteeFeature key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />

      {activeProfile !== null ? (
        <ProfileDialog
          name={leadershipProfiles[activeProfile].name}
          role={leadershipProfiles[activeProfile].role}
          bio={leadershipProfiles[activeProfile].bio}
          portrait={leadershipProfiles[activeProfile].portrait}
          onClose={() => setActiveProfile(null)}
        />
      ) : null}
    </main>
  );
}
