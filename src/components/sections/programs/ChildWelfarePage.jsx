import { InitiativeDetailPage } from "@/components/sections/programs/InitiativeDetailPage";

export function ChildWelfarePage() {
  return (
    <InitiativeDetailPage
      heroTitleLead="Child"
      heroTitleRest="Welfare and Care"
      heroSubtitle="Creating safe, caring environments where children can learn, grow, and feel supported."
      heroImage="/images/blog/card-2.png"
      introBefore="Providing"
      introHighlight="Safe Care"
      introAfter="for Every Child"
      introBody="Child Welfare and Care focuses on supporting children who may face instability or difficult circumstances at home. Navalam Foundation does not replace families or professional child-protection services. We aim to work with caregivers, schools, and local partners to promote safety, continuity in education, access to nutritious meals, and caring support."
      whyBody="Missed classes or inadequate food may indicate that a child needs additional support. This initiative matters because every child deserves safety, stability, education, nutrition, and care—not only one-time assistance."
      processBefore="How We Keep"
      processHighlight="Care Close"
      processBody="We aim to work with families and trained local partners to identify children who may need additional support. With appropriate consent, follow-up may include check-ins and referrals to education, nutrition, or healthcare services. Any child-protection concern should be handled through a documented safeguarding and referral process."
      impactBody="Consistent follow-up can help families identify needs early and connect with appropriate services. Our goal is to support children’s safety, education, nutrition, and well-being while respecting family consent and privacy."
      ctaTitle="Support Children and Families with Care"
      ctaBody="Your support helps us develop practical education, nutrition, and community-support initiatives for children and families."
      images={[
        { src: "/images/news-announcements/community-child.png", alt: "A child supported by the community" },
        { src: "/images/education-support/gallery-1.png", alt: "Children taking part in a learning activity" },
        { src: "/images/volunteer/hero.png", alt: "Volunteers spending time with children" },
        { src: "/images/about/story-main.jpg", alt: "A community care visit" },
      ]}
    />
  );
}
