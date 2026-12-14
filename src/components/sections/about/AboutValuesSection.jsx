// import { AssetImage } from "@/components/ui/AssetImage";
// import { Button } from "@/components/ui/Button";
import { AboutContainer } from "@/components/sections/about/AboutContainer";
import Link from "@/components/ui/Link";
import { FaBowlFood, FaLayerGroup, FaRegHandshake, FaTeamspeak } from "react-icons/fa6";
// import { FaDonate, FaHandHoldingWater } from "react-icons/fa";
const values = [
    {
        title: "Compassion",
        description: "We treat every person with respect and care, building support around their needs.",
        href: "/about/mission",
        cta: "Our Mission",
        icon:<FaLayerGroup/>
    },
    {
        title: "Transparency",
        description: "We communicate openly about how donations are used and what our programmes aim to achieve.",
        href: "/donate",
        cta: "Donate Responsibly",
        icon:<FaTeamspeak/>
    },
    {
        title: "Dignity",
        description: "We provide support in ways that respect each person’s choices, voice, and self-worth.",
        href: "/programs",
        cta: "Explore Our Programmes",
        icon:<FaBowlFood/>
    },
    {
        title: "Partnership",
        description: "We work with communities, volunteers, and local organisations to create practical, lasting solutions.",
        href: "/get-involved",
        cta: "Get Involved",
        icon:<FaRegHandshake/>
    },
];
export function AboutValuesSection() {
    return (<section className="bg-[#fafafa] ">
      <AboutContainer>
        <h2 className="font-[family-name:var(--font-poppins)] text-5xl font-light text-text-body lg:text-[39px] lg:leading-[61px]">
          Our <span className="font-medium text-green">Values</span>
        </h2>

        <div className="mt-10 grid gap-[21px] sm:grid-cols-2 xl:grid-cols-4">
          {values.map((value, i) => (<article key={i} className="flex h-auto w-full flex-col rounded-[36px] bg-white px-[30px] pb-[28px] pt-[28px]">
              <div className="flex h-[60px] w-[60px] py-4 items-center justify-center rounded-[8px] border border-green bg-[rgba(128,178,48,0.04)] text-green text-3xl">
                {/* <AssetImage src="/images/icons/icon-education-green.svg" alt="" width={60} height={60} className="h-[54px] w-[54px] object-contain"/> */}
              {value.icon}
              </div>
              <h4 className="mt-[26px] font-[family-name:var(--font-poppins)] text-[24px] font-light leading-[26px] text-text-body">
                {value.title}
              </h4>
              <p className="mt-2 font-[family-name:var(--font-poppins)] text-[15px] leading-[1.4] text-[rgba(130,130,130,0.7)]">
                {value.description}
              </p>
              <div className="mt-auto pt-6">
                {/* <Button  size="sm" className="gradient-orange border-0 text-white shadow-[0px_6px_17px_0px_rgba(120,80,20,0)]">
                  Read More
                </Button> */}
                <Link
              href={value.href}
              className="gradient-orange inline-flex h-11 items-center justify-center rounded-full px-6 font-[family-name:var(--font-lato)] text-sm text-white sm:h-11 sm:px-8 sm:text-base"
            >
              {value.cta}
            </Link>
              </div>
            </article>))}
        </div>
      </AboutContainer>
    </section>);
}
