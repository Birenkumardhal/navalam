import { InitiativeDetailPage } from "@/components/sections/programs/InitiativeDetailPage";

export function CommunitySupportPage() {
  return (
    <InitiativeDetailPage
      heroTitleLead="Community"
      heroTitleRest="Support Programmes"
      heroSubtitle="We aim to connect families facing difficult circumstances with practical support, local resources, and community-led solutions."
      heroImage="/images/blog/card-3.png"
      introBefore="Responding When"
      introHighlight="a Household"
      introAfter="Needs Support"
      introBody="Community Support aims to connect families with practical information, local resources, and appropriate referrals when they face a short-term challenge. Depending on available resources and consent, support may include links to food, education, healthcare, or community services. Longer-term needs may be referred to relevant programmes or partner organisations."
      whyBody="Families can face urgent needs that require timely and respectful support. Our goal is to work with local partners to help people find appropriate assistance while protecting their dignity and privacy."
      processBefore="How"
      processHighlight="Support Is Matched"
      processBody="With consent, local partners may share a household’s needs. We aim to understand what support is appropriate, connect families with available resources or referrals, and follow up where possible. The process should protect dignity, privacy, and fair access."
      impactBody="Timely, respectful support can help families manage short-term challenges and connect with longer-term services. Our goal is to strengthen local support networks rather than treat one-time assistance as a complete solution."
      ctaTitle="Support Families Facing Short-Term Needs"
      ctaBody="Your support can help us develop practical food, education, and community assistance with local partners."
      images={[
        { src: "/images/blog/card-3.png", alt: "A community support gathering" },
        { src: "/images/get-involved/grid-1.png", alt: "Neighbors taking part in a local program" },
        { src: "/images/programs/community-development.png", alt: "Community development in progress" },
        { src: "/images/about/story-overlay.jpg", alt: "Volunteers with community members" },
      ]}
    />
  );
}
