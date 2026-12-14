import { ProgramDetailPage } from "@/components/sections/programs/ProgramDetailPage";
import { FaBroom, FaDroplet, FaRecycle, FaTree } from "react-icons/fa6";


export function EnvironmentalInitiativesPage() {
  return (
    <ProgramDetailPage
      titleLead="Environmental"
      titleRest="Initiatives"
      subtitle="We aim to promote practical environmental action that helps protect the land, water, and air on which local communities depend."
      heroImage="/images/programs/environmental-initiatives.png"
      detailLead="Environmental"
      detailRest="Initiatives"
      detailIntro="A healthier environment supports healthier families and stronger livelihoods."
      detailBody="Navalam Foundation aims to work with local communities on practical environmental action, such as tree planting, maintaining shared spaces, and promoting responsible approaches to water and waste. Future activities will be planned with local residents so they respond to community needs and can continue beyond a single event."
      detailImage="/images/about/impact-bg.jpg"
      detailAlt="Community outdoors during an environmental activity"
      ctaHref="/donate/one-time?cause=environmental-sustainability"
      objectivesTitle="How We Aim to Support Environmental Sustainability"
      objectives={[
        { title: "Tree Planting and Care", description: "We aim to support community-led tree planting and care for shared green spaces.", icon: <FaTree /> },
        { title: "Water Conservation and Safety", description: "We aim to share practical guidance on reducing water waste and protecting shared water sources.", icon: <FaDroplet /> },
        { title: "Community Clean-ups", description: "We aim to support residents in caring for shared spaces and reducing litter.", icon: <FaBroom /> },
        { title: "Sustainable Daily Habits", description: "We aim to promote practical habits for reducing waste and using water responsibly.", icon: <FaRecycle /> },
      ]}
      gallery={[
        { src: "/images/programs/environmental-initiatives.png", alt: "Hands holding soil and seedlings" },
        { src: "/images/about/impact-bg.jpg", alt: "Outdoor community gathering" },
        { src: "/images/vision/hero-image.png", alt: "Children celebrating a community day" },
        { src: "/images/campaign-3.jpg", alt: "Volunteers preparing supplies" },
        { src: "/images/empower-1.jpg", alt: "People coming together for local action" },
        { src: "/images/partner-left.jpg", alt: "Children learning in an open community space" },
      ]}
    />
  );
}
