import { InvolvementDetailPage } from "@/components/sections/get-involved/InvolvementDetailPage";
import {
  FaBriefcase,
  FaChartColumn,
  FaFileLines,
  FaGraduationCap,
  FaHandsHolding,
  FaHeartPulse,
  FaTree,
  FaUsers,
} from "react-icons/fa6";

const benefits = [
  {
    title: "Purpose-led Collaboration",
    description: "Align CSR support with defined education, healthcare, nutrition, environmental, and livelihood priorities.",
    icon: <FaChartColumn />,
  },
  {
    title: "Employee Engagement",
    description: "Offer employees meaningful opportunities to volunteer or share their skills where appropriate.",
    icon: <FaUsers />,
  },
  {
    title: "Clear Reporting",
    description: "Receive updates on activities, use of resources, and outcomes, supported by available records.",
    icon: <FaFileLines />,
  },
  {
    title: "Community-led Approach",
    description: "Support initiatives shaped with local communities and partners.",
    icon: <FaHandsHolding />,
  },
];

const paths = [
  {
    title: "Education and Child Welfare",
    description: "Support learning materials, child welfare, and access to education.",
    icon: <FaGraduationCap />,
    corners: "rounded-bl-[30px] rounded-br-[100px] rounded-tl-[30px] rounded-tr-[30px]",
  },
  {
    title: "Health and Nutrition",
    description: "Support healthcare access, nutrition, and wellness awareness.",
    icon: <FaHeartPulse />,
    corners: "rounded-bl-[100px] rounded-br-[30px] rounded-tl-[30px] rounded-tr-[30px]",
  },
  {
    title: "Environment and Sustainability",
    description: "Support environmental action, water awareness, and community clean-ups.",
    icon: <FaTree />,
    corners: "rounded-bl-[30px] rounded-br-[30px] rounded-tl-[30px] rounded-tr-[100px]",
  },
  {
    title: "Livelihoods and Community Development",
    description: "Support farmers, women’s empowerment, and community development.",
    icon: <FaBriefcase />,
    corners: "rounded-bl-[30px] rounded-br-[30px] rounded-tl-[100px] rounded-tr-[30px]",
  },
];

export function CsrPage() {
  return (
    <InvolvementDetailPage
      heroTitle="Corporate Social Responsibility"
      heroSubtitle="Companies can explore CSR partnerships with Navalam Foundation to support education, healthcare, nutrition, environmental initiatives, and sustainable livelihoods."
      heroImage="/images/get-involved/grid-2.png"
      ctaLabel="Start a CSR Partnership"
      formId="csr-enquiry"
      whyLead="Why Choose Navalam Foundation"
      whyHighlight="for CSR?"
      benefits={benefits}
      pathsTitle="CSR"
      pathsRest="Focus Areas"
      pathsIntro="Choose the focus areas that fit your company’s CSR goals."
      paths={paths}
      source="csr"
      formTitle="CSR Enquiry"
      fields={[
        { label: "Organisation Name", placeholder: "Enter your company name", wide: true },
        { label: "Contact Name", placeholder: "Enter the contact person’s name" },
        { label: "Email Address", placeholder: "Enter your email", type: "email" },
        { label: "Phone Number", placeholder: "Enter your phone number", type: "tel" },
        { label: "City and State", placeholder: "e.g. Chennai, Tamil Nadu" },
        {
          label: "CSR Focus Area",
          type: "checkboxes",
          wide: true,
          options: ["Education and Child Welfare", "Health and Nutrition", "Environment and Sustainability", "Livelihoods and Community Development"],
        },
        {
          label: "Partnership Type",
          type: "select",
          placeholder: "Choose a partnership type",
          options: ["Funding", "Employee volunteering", "In-kind support", "Expertise"],
        },
        { label: "Proposed Contribution or CSR Budget", placeholder: "e.g. ₹5,00,000 or describe support" },
        { label: "Preferred Timeline", placeholder: "When you would like to begin", wide: true },
        { label: "Message", placeholder: "Tell us about your CSR goals", type: "textarea", wide: true, optional: true },
      ]}
      submitLabel="Submit CSR Enquiry"
      closing={{
        title: "Building CSR Partnerships",
        body: "We are developing responsible partnerships with companies to support education, healthcare, nutrition, environmental action, and community development.",
        ctaLabel: "Start a CSR Partnership",
      }}
    />
  );
}
