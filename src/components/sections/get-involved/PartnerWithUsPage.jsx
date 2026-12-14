import { InvolvementDetailPage } from "@/components/sections/get-involved/InvolvementDetailPage";
import {
  FaAward,
  FaBullhorn,
  FaDiagramProject,
  FaHandshake,
  FaInfinity,
  FaLightbulb,
  FaLocationDot,
  FaPeopleGroup,
} from "react-icons/fa6";

const benefits = [
  {
    title: "Shared Impact",
    description: "Work with us on initiatives that aim to support education, healthcare, nutrition, and livelihoods.",
    icon: <FaHandshake />,
  },
  {
    title: "Trust and Transparency",
    description: "Build partnerships grounded in clear communication, responsible use of resources, and community-led work.",
    icon: <FaAward />,
  },
  {
    title: "Community Connection",
    description: "Collaborate with local communities through respectful, needs-led engagement.",
    icon: <FaLocationDot />,
  },
  {
    title: "Long-term Collaboration",
    description: "Develop partnerships designed to grow responsibly beyond a single campaign.",
    icon: <FaInfinity />,
  },
];

const paths = [
  {
    title: "Programme Partner",
    description: "Support an ongoing programme through funding, materials, or expertise.",
    icon: <FaDiagramProject />,
    corners: "rounded-bl-[30px] rounded-br-[100px] rounded-tl-[30px] rounded-tr-[30px]",
  },
  {
    title: "Community Partner",
    description: "Work with local groups on outreach, education, nutrition, or community support.",
    icon: <FaPeopleGroup />,
    corners: "rounded-bl-[100px] rounded-br-[30px] rounded-tl-[30px] rounded-tr-[30px]",
  },
  {
    title: "Skills Partner",
    description: "Share professional skills through training, mentoring, or pro-bono support.",
    icon: <FaLightbulb />,
    corners: "rounded-bl-[30px] rounded-br-[30px] rounded-tl-[30px] rounded-tr-[100px]",
  },
  {
    title: "Campaign Partner",
    description: "Collaborate on a focused initiative supporting food, education, health, or the environment.",
    icon: <FaBullhorn />,
    corners: "rounded-bl-[30px] rounded-br-[30px] rounded-tl-[100px] rounded-tr-[30px]",
  },
];

export function PartnerWithUsPage() {
  return (
    <InvolvementDetailPage
      heroTitle="Partner With Us"
      heroSubtitle="Organisations, institutions, and local groups can work with Navalam Foundation to support education, healthcare, nutrition, livelihoods, and community development."
      heroImage="/images/get-involved/grid-3.png"
      ctaLabel="Become a Partner"
      formId="partner-registration"
      whyLead="Why Partner"
      whyHighlight="with Us"
      benefits={benefits}
      pathsTitle="Partnership"
      pathsRest="Paths"
      pathsIntro="Choose the way your organisation would like to work with us."
      paths={paths}
      source="partner"
      formTitle="Partnership Enquiry"
      fields={[
        { label: "Organisation Name", placeholder: "Enter your organisation name", wide: true },
        { label: "Contact Name", placeholder: "Enter the contact person’s name" },
        { label: "Email Address", placeholder: "Enter your email", type: "email" },
        { label: "Phone Number", placeholder: "Enter your phone number", type: "tel" },
        { label: "City and State", placeholder: "e.g. Chennai, Tamil Nadu" },
        {
          label: "Partnership Interest",
          type: "select",
          placeholder: "Choose a partnership path",
          options: ["Programme Partner", "Community Partner", "Skills Partner", "Campaign Partner", "Not sure yet"],
        },
        { label: "Proposed Contribution", placeholder: "Funding, materials, skills, venue…" },
        { label: "Preferred Timeline", placeholder: "When you would like to begin", wide: true },
        { label: "Message", placeholder: "Tell us about your organisation and idea", type: "textarea", wide: true, optional: true },
      ]}
      submitLabel="Start a Partnership Conversation"
      closing={{
        title: "Building Partnerships for Impact",
        body: "We are developing partnerships with organisations, institutions, and local groups to support education, healthcare, nutrition, livelihoods, and community development.",
        ctaLabel: "Partner With Us",
      }}
    />
  );
}
