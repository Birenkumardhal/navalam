// import { AssetImage } from "@/components/ui/AssetImage";
// import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import Link from "@/components/ui/Link";
import { FaGraduationCap, FaHandshake, FaHeartPulse, FaUserGroup } from "react-icons/fa6";

const actionCards = [
  {
    title: "Inspiring Young Minds",
    description:
      "Unlocking the power of education to nurture dreams, build confidence, and create endless opportunities for every child.",
    icon: <FaGraduationCap/>,
    color:"text-green",
    border: "border-green",
    href: "/donate",
  },
  {
    title: "Spreading Hope and Kindness",
    description:
      "Bringing compassion into action by supporting vulnerable lives and creating moments of care, dignity, and happiness.",
    icon: <FaHandshake/>,
    color:"text-orange",
    border: "border-orange",
    href: "/get-involved/volunteer",
  },
  {
    title: "Uplifting Communities",
    description:
      "Empowering families and strengthening communities through meaningful support, shared opportunities, and collective growth.",
    icon: <FaUserGroup/>,
    color:"text-orange",
    border: "border-orange",
    href: "/get-involved/partner-with-us",
  },
  {
    title: "Fundraise for a Cause",
    description:
      "Join us in raising funds to support education, healthcare, and community development initiatives.",
    icon: <FaHeartPulse/> ,
    color:"text-green",
    border: "border-green",
    href: "/donate",
  },
];

export function EmpoweringLivesSection() {
  return (
    <Section>
      <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <div>
          <h2 className="section-title">
            Empowering <span className="font-medium text-green">Lives Through</span>{" "}
            Compassionate Action
          </h2>
          <p className="section-copy mt-4">
            We work together to uplift communities through compassion, action,
            sustainability, and long-term social impact. Driven by empathy, we
            support vulnerable communities by inspiring hope and dignity.
          </p>
          <div className="mt-6">
            {/* <Button size="sm">Read More</Button> */}
            <Link
              href="/about"
              className="gradient-orange inline-flex h-11 items-center justify-center rounded-full px-6 font-[family-name:var(--font-lato)] text-sm text-white sm:h-11 sm:px-8 sm:text-base"
            >
              Read More
            </Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {actionCards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className={`block rounded-3xl border bg-white p-5 transition hover:-translate-y-0.5 text-center lg:text-start text-3xl ${card.border} ${card.color}`}
            >
              {/* <AssetImage
                src={card.icon}
                alt=""
                width={56}
                height={56}
                className="h-14 w-14 object-contain mx-auto lg:mx-0"
              /> */}
              {card.icon}
              <h3 className="mt-4 font-[family-name:var(--font-poppins)] text-lg font-medium text-text-body">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-text-body">
                {card.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </Section>
  );
}
