import { InvolvementDetailPage } from "@/components/sections/get-involved/InvolvementDetailPage";
import {
  FaClipboardList,
  FaCoins,
  FaComments,
  FaCompass,
  FaHandHoldingHand,
  FaHouseUser,
  FaLandmark,
  FaScaleBalanced,
} from "react-icons/fa6";

const benefits = [
  {
    title: "Responsible Governance",
    description: "Help the Foundation remain accountable, careful, and well governed.",
    icon: <FaScaleBalanced />,
  },
  {
    title: "Community Stewardship",
    description: "Support decisions that reflect community needs and perspectives.",
    icon: <FaHandHoldingHand />,
  },
  {
    title: "Strategic Direction",
    description: "Help shape priorities for programmes, partnerships, and responsible growth.",
    icon: <FaCompass />,
  },
  {
    title: "Long-term Contribution",
    description: "Help build a strong foundation for the organisation’s future work.",
    icon: <FaLandmark />,
  },
];

const paths = [
  {
    title: "Advisory Guidance",
    description: "Offer guidance on direction, partnerships, and long-term planning.",
    icon: <FaComments />,
    corners: "rounded-bl-[30px] rounded-br-[100px] rounded-tl-[30px] rounded-tr-[30px]",
  },
  {
    title: "Programme Oversight",
    description: "Review how education, health, nutrition, and community programmes are delivered.",
    icon: <FaClipboardList />,
    corners: "rounded-bl-[100px] rounded-br-[30px] rounded-tl-[30px] rounded-tr-[30px]",
  },
  {
    title: "Finance and Accountability",
    description: "Support careful use of funds, reporting, and financial oversight.",
    icon: <FaCoins />,
    corners: "rounded-bl-[30px] rounded-br-[30px] rounded-tl-[30px] rounded-tr-[100px]",
  },
  {
    title: "Community Representation",
    description: "Bring local insight to decisions and help keep the organisation connected to community needs.",
    icon: <FaHouseUser />,
    corners: "rounded-bl-[30px] rounded-br-[30px] rounded-tl-[100px] rounded-tr-[30px]",
  },
];

export function BecomeTrusteePage() {
  return (
    <InvolvementDetailPage
      heroTitle="Future Trustee Opportunities"
      heroSubtitle="Trustees help guide the Foundation’s governance, accountability, and long-term direction. We are not currently recruiting trustees, but you may register your interest for future opportunities."
      heroImage="/images/leadership/hero-image.png"
      ctaLabel="Register Your Interest"
      formId="trustee-interest"
      whyLead="Why Consider Becoming"
      whyHighlight="a Trustee"
      benefits={benefits}
      pathsTitle="Areas of Future"
      pathsRest="Trustee Responsibility"
      paths={paths}
      pathsNote="Registering interest does not guarantee appointment. Trustee appointments are subject to the Foundation’s trust deed, governance process, and applicable legal requirements."
      source="trustee"
      formTitle="Register Your Interest"
      fields={[
        { label: "Full Name", placeholder: "Enter your full name", wide: true },
        { label: "Email Address", placeholder: "Enter your email", type: "email" },
        { label: "Phone Number", placeholder: "Enter your phone number", type: "tel" },
        { label: "City and State", placeholder: "e.g. Chennai, Tamil Nadu", wide: true },
        { label: "Professional Background", placeholder: "Your current or past profession", wide: true },
        { label: "Relevant Experience", placeholder: "Governance, finance, programmes, community work…", type: "textarea", wide: true },
        {
          label: "Area of Interest",
          type: "select",
          placeholder: "Choose an area",
          options: ["Advisory Guidance", "Programme Oversight", "Finance and Accountability", "Community Representation"],
        },
        { label: "Availability", placeholder: "e.g. One meeting a month" },
        { label: "Potential Conflicts of Interest", placeholder: "List any, or write None", type: "textarea", wide: true },
        { label: "Message or Motivation", placeholder: "Why would you like to serve as a trustee?", type: "textarea", wide: true },
      ]}
      formNote="Registering interest does not guarantee appointment. Trustee appointments are subject to the Foundation’s trust deed, governance process, and applicable legal requirements."
      submitLabel="Register Your Interest"
      closing={{
        title: "Building Responsible Governance",
        body: "Navalam Foundation is developing its governance structure with a focus on accountability, community voice, and responsible stewardship.",
      }}
    />
  );
}
