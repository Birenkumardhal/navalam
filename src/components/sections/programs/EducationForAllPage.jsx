import { InitiativeDetailPage } from "@/components/sections/programs/InitiativeDetailPage";

export function EducationForAllPage() {
  return (
    <InitiativeDetailPage
      heroTitleLead="Education"
      heroTitleRest="for All"
      heroSubtitle="We aim to support children who face barriers to education, including cost, distance, and family responsibilities."
      heroImage="/images/blog/card-5.png"
      introBefore="Opening"
      introHighlight="Doors"
      introAfter="to Education"
      introBody="Education for All aims to support children who face barriers to attending school, including cost, distance, or family responsibilities. Navalam Foundation hopes to work with families, schools, and local partners to provide learning materials, practical guidance, and referrals to appropriate education services where possible."
      whyBody="Missing school can affect learning, confidence, and future opportunities. Our goal is to help families explore practical next steps that support children’s continued participation in education."
      processBefore="How Re-enrolment"
      processHighlight="Support Could Work"
      processBody="With family consent, local partners may help identify children who have stopped attending school and understand the barriers to returning. Where appropriate, families may be connected with schools, education services, learning materials, or safe study support. Any follow-up should respect privacy and be coordinated with caregivers and qualified education partners."
      impactBody="Returning to school can help children reconnect with learning and routine. Our goal is to help families explore practical, sustainable steps towards continued education."
      ctaTitle="Support Children’s Education"
      ctaBody="Your support can help us develop learning materials, education guidance, and referrals for children facing barriers to school."
      images={[
        { src: "/images/blog/card-5.png", alt: "Children learning together" },
        { src: "/images/education-support/hero.png", alt: "An education support session" },
        { src: "/images/education-support/gallery-2.png", alt: "Students with learning materials" },
        { src: "/images/education-support/details.png", alt: "A classroom supported by the foundation" },
      ]}
    />
  );
}
