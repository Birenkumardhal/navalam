import { InitiativeDetailPage } from "@/components/sections/programs/InitiativeDetailPage";

export function WomenEmpowermentPage() {
  return (
    <InitiativeDetailPage
      heroTitleLead="Women’s"
      heroTitleRest="Empowerment"
      heroSubtitle="We aim to support women with skills, confidence, and greater opportunities to participate in community life."
      heroImage="/images/blog/card-6.png"
      introBefore="Providing"
      introHighlight="Skills and Support"
      introAfter="to Women"
      introBody="Women’s Empowerment aims to support women who want to build skills, explore livelihood opportunities, and have a stronger voice in decisions that affect their households. We hope to work with local partners to offer practical learning, peer support, and access to relevant resources over time."
      whyBody="When women have access to skills, opportunities, and a voice in decision-making, families and communities can benefit. Our goal is to support confidence, participation, and greater economic opportunity."
      processBefore="How"
      processHighlight="Women’s Groups Work"
      processBody="Women who choose to participate can join a local group, explore a practical skill, and meet regularly with a trained facilitator or mentor. Sessions may include practical learning, financial-literacy guidance, and peer support. Participants can share what they learn with others as the programme develops."
      impactBody="Access to skills, supportive peer networks, and livelihood information can help women build confidence and participate more actively in household and community decisions. Our goal is to create opportunities that respect each woman’s choices and circumstances."
      ctaTitle="Support Women’s Skills and Opportunities"
      ctaBody="Your support can help us develop practical learning, peer support, and livelihood opportunities for women."
      images={[
        { src: "/images/blog/card-6.png", alt: "Women taking part in a community program" },
        { src: "/images/get-involved/grid-4.png", alt: "A local gathering supporting women" },
        { src: "/images/partner-right.jpg", alt: "Community members working together" },
        { src: "/images/about/mission-main.jpg", alt: "Volunteers supporting a community initiative" },
      ]}
    />
  );
}
