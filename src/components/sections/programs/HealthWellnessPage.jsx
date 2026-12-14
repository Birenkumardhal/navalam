import { ProgramDetailPage } from "@/components/sections/programs/ProgramDetailPage";
import {
  FaUserGroup,
  FaStethoscope,
  FaBaby,
  FaHeartPulse,
} from "react-icons/fa6";


export function HealthWellnessPage() {
  return (
    <ProgramDetailPage
      titleLead="Health"
      titleRest="and Wellness"
      subtitle="Supporting families through accessible healthcare, preventive guidance, nutrition, and everyday wellness support."
      heroImage="/images/programs/health-wellness.png"
      detailLead="Health"
      detailRest="and Wellness"
      detailIntro="Good health gives every family the strength to learn, work, and thrive."
      detailBody="Health and Wellness is our focus on preventive care. We aim to provide basic health check-ups, hygiene education, and guidance for mothers and children, helping families recognise health concerns early. When someone needs medicine, a diagnostic test, or a clinic visit, we aim to connect them with appropriate healthcare assistance."
      detailImage="/images/blog/card-4.png"
      detailAlt="Community members receiving health support"
detailSuffix="Details"
ctaLabel="Donate to Health and Wellness"
ctaHref="/donate/one-time?cause=health-nutrition"
objectivesTitle="What We Do"
objectives={[
  {
    title: "Community Health Camps",
    description:
      "We aim to bring basic health check-ups closer to home, reducing the need for families to travel for initial guidance.",
    icon: <FaUserGroup />,
  },
  {
    title: "Preventive Care Guidance",
    description:
      "We share practical guidance on hygiene, common illnesses, and when to seek medical care.",
    icon: <FaStethoscope />,
  },
  {
    title: "Maternal and Child Health",
    description:
      "We focus on the health needs of mothers and children who may face barriers to timely care.",
    icon: <FaBaby />,
  },
  {
    title: "Health Awareness",
    description:
      "We promote simple health practices that help families make informed decisions and seek care early.",
    icon: <FaHeartPulse />,
  },
]}
      gallery={[
        { src: "/images/programs/health-wellness.png", alt: "Health and wellness outreach" },
        { src: "/images/blog/card-4.png", alt: "Healthcare assistance in the community" },
        { src: "/images/volunteer/hero.png", alt: "Volunteers supporting a health drive" },
        { src: "/images/get-involved/grid-1.png", alt: "Community members gathered for care" },
        { src: "/images/mission/impact-photo.png", alt: "Families reached through the program" },
        { src: "/images/about/mission-main.jpg", alt: "Volunteers helping during a community visit" },
      ]}
    />
  );
}
