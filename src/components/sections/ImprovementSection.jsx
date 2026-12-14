// import { AssetImage } from "@/components/ui/AssetImage";
// import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import Link from "@/components/ui/Link";
import { FaGraduationCap, FaHeartCirclePlus, FaPlantWilt} from "react-icons/fa6";
import { FaShieldAlt } from "react-icons/fa";
// import { Links } from "react-router-dom";

const cards = [
  {
    title: "Education for Every Dream",
    featured: true,
    desc: "Empowering young minds through quality education, essential learning resources, and opportunities that turn little dreams into brighter futures.",
    icon: <FaGraduationCap />,
  },
  {
    title: "Healthy Children, Happy Futures",
    featured: false,
    desc:"Supporting children’s health, nutrition, and overall well-being so they can grow stronger, live healthier lives, and enjoy a happy childhood.",
    icon: <FaHeartCirclePlus />,
    href:'/programs/healthcare-assistance'
  },
  {
    title: "Safe Childhood, Strong Tomorrow",
    featured: false,
    desc:"Creating a caring and protective environment where every child feels valued, respected, and empowered to reach their full potential.",
    icon: <FaShieldAlt />,
    href:'/programs/child-welfare-care'
  },
  {
    title: "Little Steps, Big Possibilities",
    featured: false,
    desc:"Encouraging creativity, confidence, and essential life skills that help children discover their strengths and build a better tomorrow.",
    icon: <FaPlantWilt />,
    href:'/programs/community-support'
  },
];

export function ImprovementSection() {
  return (
    <Section>
      <div className="rounded-3xl bg-[rgba(185,184,181,0.08)] px-5 pb-24 pt-12 sm:px-8 sm:pb-28">
        <h2 className="section-title text-center">
          A <span className="font-medium text-green">Better Future</span> for Every{" "}
          <span className="relative inline-block px-2">
            <img
              src="/images/icons/improvement-badge.svg"
              alt=""
              className="pointer-events-none absolute left-1/2 top-1/2 h-[1.2em] w-[120%] max-w-none -translate-x-1/2 -translate-y-[46%] object-fill"
            />
            <span className="relative font-medium">Child</span>
          </span>
        </h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((card, index) => (
            <article
              key={index}
              className="flex flex-col rounded-3xl text-center  bg-white p-5 shadow-[0px_4px_18px_rgba(0,0,0,0.08)] transition duration-300 hover:-translate-y-1 lg:text-start"
            >
              <div
                className={`mb-4 flex h-14 w-14 items-center justify-center mx-auto lg:mx-0 rounded-xl text-2xl text-white ${
                  card.featured
                    ? "gradient-orange"
                    : "gradient-orange border border-orange bg-[rgba(247,183,13,0.05)]"
                }`}
              >
                {/* <AssetImage
                  src={card.icon}
                  alt=""
                  width={32}
                  height={32}
                  className="h-8 w-8 object-contain"
                /> */}
                {card.icon}
              </div>
              <h3 className="font-[family-name:var(--font-poppins)] text-lg font-medium text-text-body">
                {card.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-[rgba(130,130,130,0.85)]">
                {card.desc}
              </p>
              <div className="mt-5">
                {card.featured ? (
                  // <Button size="sm">Read More</Button>
                  <Link
                                href="/programs/education-for-all"
                                className="gradient-orange inline-flex h-11 items-center justify-center rounded-full px-6 font-[family-name:var(--font-lato)] text-sm text-white sm:h-11 sm:px-8 sm:text-base"
                              >
                                Read More
                              </Link>
                ) : (
                  // <Button variant="outline-orange" size="sm">
                  //   Read More
                  // </Button>
                  <Link
                                href={card.href}
                                className="gradient-orange inline-flex h-11 items-center justify-center rounded-full px-6 font-[family-name:var(--font-lato)] text-sm text-white sm:h-11 sm:px-8 sm:text-base"
                              >
                                Read More
                              </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
