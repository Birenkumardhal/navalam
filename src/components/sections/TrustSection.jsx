import Image from "@/components/ui/Image";
// import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import Link from "@/components/ui/Link";

const trustCards = [
  {
    image: "/images/happy.jpg",
    title: "Every Rupee Makes a Difference",
    cta: "Make an Impact",
    description:
      "We believe every donation should be managed responsibly and used purposefully to help transform lives.",
  },
  {
    image: "/images/honesty.jpg",
    title: "Honesty in Every Action",
    cta: "Support Now",
    description:
      "We build lasting relationships through open communication, ethical practices, and a genuine commitment to doing good.",
  },
  {
    image: "/images/Belief.jpg",
    title: "Impact You Can Trust",
    cta: "Change Lives",
    description:
      "We make every initiative meaningful through measurable progress, genuine care, and positive transformation in the communities we serve.",
  },
  {
    image: "/images/trust.jpg",
    title: "Your Trust, Our Responsibility",
    cta: "Give Hope",
    description:
      "We honour every contribution with integrity, compassion, and a commitment to creating meaningful social change.",
  },
  {
    image: "/images/help.jpg",
    title: "Giving with Complete Confidence",
    cta: "Give Today",
    description:
      "We inspire confidence through transparent processes, responsible decisions, and a genuine commitment to every cause.",
  },
];

export function TrustSection() {
  return (
    <Section>
      <h2 className="section-title">
        Transparency <span className="font-medium text-green">and Trust</span>
      </h2>
      <p className="section-copy mt-4 max-w-2xl">
        Trust is the foundation of meaningful change. At Navalam Foundation, we believe in honesty, accountability, and responsible stewardship, ensuring that every contribution is used purposefully and every effort contributes to lasting impact.
      </p>

      <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {trustCards.map((card) => (
          <article key={card.title} className="overflow-hidden rounded-3xl bg-[#fafafa] border-green border-1">
            <div className="relative h-44">
              <Image
                src={card.image}
                alt={card.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <h3 className="font-[family-name:var(--font-poppins)] text-lg font-medium text-text-body">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-text-muted">
                {card.description}
              </p>
              <div className="mt-4">
                {/* <Button size="sm">Read More</Button> */}
                <Link
              href="/donate"
              aria-label={`${card.cta}: donate to Navalam Foundation`}
              className="gradient-orange inline-flex h-11 items-center justify-center rounded-full px-6 font-[family-name:var(--font-lato)] text-sm text-white sm:h-11 sm:px-8 sm:text-base"
            >
              {card.cta}
            </Link>
              </div>
            </div>
          </article>
        ))}

        <article className="overflow-hidden rounded-3xl bg-[#fafafa] border-1 border-green">
          <div className="relative h-44">
            <Image
              src="/images/trust-2.jpg"
              alt="Volunteers working with families in the community"
              fill
              className="object-cover"
            />
          </div>
          <div className="p-5">
            <h3 className="font-[family-name:var(--font-poppins)] text-lg font-medium text-text-body">
              Communities Served
            </h3>
            <p className="mt-2 text-sm leading-6 text-text-muted">
              Supporting children and families through education, healthcare, and community initiatives.
            </p>
            <div className="mt-4">
              <Link
                href="/programs"
                className="gradient-orange inline-flex h-11 items-center justify-center rounded-full px-6 font-[family-name:var(--font-lato)] text-sm text-white sm:h-11 sm:px-8 sm:text-base"
              >
                Explore Our Causes
              </Link>
            </div>
          </div>
        </article>
      </div>
    </Section>
  );
}
