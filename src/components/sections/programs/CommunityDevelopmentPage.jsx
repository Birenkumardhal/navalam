import { ProgramDetailPage } from "@/components/sections/programs/ProgramDetailPage";
import { FaChildren, FaGraduationCap, FaHandshake, FaPeopleRoof } from "react-icons/fa6";


export function CommunityDevelopmentPage() {
  return (
    <ProgramDetailPage
      titleLead="Community"
      titleRest="Development"
      subtitle="We aim to strengthen neighbourhoods through shared skills, local leadership, and practical support."
      heroImage="/images/programs/community-development.png"
      detailLead="Community"
      detailRest="Development"
      detailIntro="Communities flourish when people have the tools to shape their own future."
      detailBody="Navalam Foundation aims to work with local communities on practical activities such as skills learning, youth engagement, and care for shared spaces. Residents should help identify priorities so that future work reflects local needs rather than a one-time visit. Our goal is to encourage participation, local leadership, and stronger community connections."
      detailImage="/images/about/story-main.jpg"
      detailAlt="Community members learning together"
      ctaHref="/donate/one-time?cause=community-development"
      objectivesTitle="How We Support Community Development"
      objectives={[
        { title: "Local Skill Building", description: "We aim to support practical learning that residents can use in work, household activities, or community projects.", icon: <FaGraduationCap /> },
        { title: "Youth Engagement", description: "We aim to create opportunities for young people to participate, learn, and contribute to community life.", icon: <FaChildren /> },
        { title: "Shared Community Spaces", description: "We aim to support safe, welcoming spaces where neighbours can meet, learn, and work together.", icon: <FaPeopleRoof /> },
        { title: "Collective Local Action", description: "We aim to listen to residents, identify local priorities, and support community-led solutions.", icon: <FaHandshake /> },
      ]}
      gallery={[
        { src: "/images/programs/community-development.png", alt: "Community development activity" },
        { src: "/images/about/story-main.jpg", alt: "Neighbors gathered for a learning session" },
        { src: "/images/about/story-overlay.jpg", alt: "Children taking part in a community program" },
        { src: "/images/empower-3.jpg", alt: "Young people raising their hands together" },
        { src: "/images/blog/card-3.png", alt: "A local support program in progress" },
        { src: "/images/get-involved/grid-3.png", alt: "Volunteers working alongside the community" },
      ]}
    />
  );
}
