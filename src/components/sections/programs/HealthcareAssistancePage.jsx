import { InitiativeDetailPage } from "@/components/sections/programs/InitiativeDetailPage";

export function HealthcareAssistancePage() {
  return (
    <InitiativeDetailPage
      heroTitleLead="Healthcare"
      heroTitleRest="Assistance"
      heroSubtitle="Connecting families with trusted healthcare providers through information, referrals, and practical support."
      heroImage="/images/blog/card-4.png"
      introBefore="Helping Families"
      introHighlight="Access Appropriate"
      introAfter="Care"
      introBody="Healthcare assistance focuses on helping families navigate care when cost, distance, or lack of information creates a barrier. Navalam Foundation aims to connect people with trusted healthcare providers, relevant referrals, and practical guidance. Where funding is available, support may help with eligible healthcare costs, subject to assessment."
      whyBody="Knowing that care is needed is not the same as being able to access it. Families may need help finding the right service, understanding a referral, or planning follow-up."
      processBefore="How We Connect"
      processHighlight="Families to Care"
      processBody="Where appropriate, local partners may help identify families who need support. With consent, trained volunteers can help connect them with registered healthcare providers or referral services. Any financial assistance depends on available resources and an individual assessment. Cases outside our scope are referred to qualified healthcare providers."
      impactBody="By helping families address barriers such as cost, distance, or lack of information, we aim to make it easier for them to seek appropriate care and continue their treatment."
      ctaTitle="Help Families Access Healthcare"
      ctaBody="Your support helps families connect with trusted healthcare providers, referrals, and practical assistance."
      images={[
        { src: "/images/blog/card-4.png", alt: "Healthcare assistance in the community" },
        { src: "/images/programs/health-wellness.png", alt: "A community health outreach" },
        { src: "/images/volunteer/hero.png", alt: "Volunteers supporting a health visit" },
        { src: "/images/mission/impact-photo.png", alt: "Families reached through healthcare assistance" },
      ]}
    />
  );
}
