import { ProgramDetailPage } from "@/components/sections/programs/ProgramDetailPage";
import { FaCloudSun, FaSeedling, FaStore, FaToolbox } from "react-icons/fa6";


export function SupportingFarmersPage() {
  return (
    <ProgramDetailPage
      titleLead="Supporting"
      titleRest="Farmers"
      subtitle="We aim to support smallholder farmers through practical guidance, access to resources, and more secure livelihoods."
      heroImage="/images/programs/supporting-farmers.png"
      detailLead="Supporting"
      detailRest="Farmers"
      detailIntro="When farmers thrive, families and local food systems grow stronger."
      detailBody="Navalam Foundation aims to support small and marginal farmers through seasonal guidance, access to essential inputs, and connections to fairer local markets. We hope to promote practical approaches that help farms adapt to changing weather and protect soil for future seasons. By supporting farming families, we aim to strengthen local food systems and community well-being."
      detailImage="/images/blog/card-1.png"
      detailAlt="Harvest and food grown by local farmers"
      ctaLabel="Support Farmer Livelihoods"
      ctaHref="/donate/one-time?cause=livelihoods-empowerment"
      objectivesTitle="How We Aim to Support Farmers"
      objectives={[
        { title: "Seasonal Farming Guidance", description: "Timely advice on sowing, crop care, and harvesting so farmers can plan each season with greater confidence.", icon: <FaSeedling /> },
        { title: "Seed and Tool Support", description: "Helping small and marginal farmers access essential inputs without taking on unmanageable debt.", icon: <FaToolbox /> },
        { title: "Local Market Linkages", description: "Connecting farmers with fairer local buyers so they can sell their harvests with greater confidence.", icon: <FaStore /> },
        { title: "Climate-Ready Practices", description: "Promoting simple soil and water practices that help farms adapt to changing weather and remain productive.", icon: <FaCloudSun /> },
      ]}
      gallery={[
        { src: "/images/programs/supporting-farmers.png", alt: "Farmers supported by the program" },
        { src: "/images/blog/card-1.png", alt: "Grain harvested for local families" },
        { src: "/images/food-distribution/circle-1.png", alt: "Fresh food prepared for distribution" },
        { src: "/images/partner-left.jpg", alt: "Community members sharing a meal outdoors" },
        { src: "/images/campaign-1.jpg", alt: "Supplies gathered for farming families" },
        { src: "/images/empower-2.jpg", alt: "Children whose families depend on local farms" },
      ]}
    />
  );
}
