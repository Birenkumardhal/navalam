import { InitiativeDetailPage } from "@/components/sections/programs/InitiativeDetailPage";

export function FoodDistributionDrivePage() {
  return (
    <InitiativeDetailPage
      heroTitleLead="Food and Nutrition"
      heroTitleRest="Support"
      heroSubtitle="We aim to support families facing food insecurity through nutritious food assistance and practical support during difficult periods."
      heroImage="/images/food-distribution/hero.png"
      introBefore="Providing"
      introHighlight="Nutritious Food"
      introAfter="to Families"
      introBody="Food and Nutrition Support aims to help families facing food insecurity access nutritious staples and meals. We hope to work with local partners to provide practical assistance during periods of shortage or crisis while respecting each family’s dignity and choices."
      whyBody="Food insecurity can affect health, learning, and household stability. Our goal is to connect families with appropriate food support and help them access available resources."
      processBefore="How Food Support"
      processHighlight="Could Work"
      processBody="With appropriate consent, local partners may help identify households experiencing food insecurity. If resources allow, trained volunteers and partners could coordinate food assistance, keep simple records, and consider dietary needs. Any distribution process would follow clear criteria, protect personal information, and aim to avoid duplication."
      impactBody="Timely food assistance can help families manage short periods of food insecurity while preserving dignity. Our goal is to work with communities and partners to connect households with appropriate support."
      ctaTitle="Support Food and Nutrition Assistance"
      ctaBody="Your support can help us develop practical food assistance for families facing short-term food insecurity."
      images={[
        { src: "/images/food-distribution/circle-1.png", alt: "Food packed for families" },
        { src: "/images/food-distribution/circle-3.png", alt: "Children receiving nutritious food" },
        { src: "/images/food-distribution/circle-2.png", alt: "Children sharing a meal" },
        { src: "/images/food-distribution/circle-4.png", alt: "A community food initiative" },
      ]}
    />
  );
}
