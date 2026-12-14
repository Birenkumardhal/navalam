import { InvolvementDetailPage } from "@/components/sections/get-involved/InvolvementDetailPage";

import {
  FaPeopleGroup,
  FaSeedling,
  FaBookOpen,
  FaHandHoldingHeart,
} from "react-icons/fa6";

const benefits = [
  {
    title: "Community Impact",
    description: "Contribute your time and skills to support the communities we serve.",
    icon: <FaPeopleGroup />,
  },
  {
    title: "Personal Growth",
    description:
      "Develop new skills, build confidence, and grow as an individual.",
    icon: <FaSeedling />,
  },
  {
    title: "Learning and Exposure",
    description:
      "Gain practical experience and learn more about community-based work.",
    icon: <FaBookOpen />,
  },
  {
    title: "Social Responsibility",
    description:
      "Take part in meaningful activities that contribute to a more caring society.",
    icon: <FaHandHoldingHeart />,
  },
];

import {
  FaChalkboardUser,
  FaCalendarCheck,
  FaShareNodes,
} from "react-icons/fa6";

const paths = [
  {
    title: "Field Volunteer",
    description: "Work on the ground directly with communities in need.",
    icon: <FaPeopleGroup />,
    corners:
      "rounded-bl-[30px] rounded-br-[100px] rounded-tl-[30px] rounded-tr-[30px]",
  },
  {
    title: "Teaching Volunteer",
    description:
      "Support children’s learning alongside teachers and education partners.",
    icon: <FaChalkboardUser />,
    corners:
      "rounded-bl-[100px] rounded-br-[30px] rounded-tl-[30px] rounded-tr-[30px]",
  },
  {
    title: "Event Volunteer",
    description:
      "Help organise and run events and awareness activities.",
    icon: <FaCalendarCheck />,
    corners:
      "rounded-bl-[30px] rounded-br-[30px] rounded-tl-[30px] rounded-tr-[100px]",
  },
  {
    title: "Social Media Volunteer",
    description:
      "Share programme stories, photos, and volunteer calls on the Foundation’s channels.",
    icon: <FaShareNodes />,
    corners:
      "rounded-bl-[30px] rounded-br-[30px] rounded-tl-[100px] rounded-tr-[30px]",
  },
];

export function VolunteerPage() {
  return (
    <InvolvementDetailPage
      heroTitle="Become a Volunteer"
      heroSubtitle="Share your time and skills through education, community support, outreach, or fundraising."
      heroImage="/images/volunteer/hero.png"
      ctaLabel="Apply to Volunteer"
      formId="volunteer-registration"
      whyLead="Why Volunteer"
      whyHighlight="with Us"
      benefits={benefits}
      pathsTitle="Volunteer"
      pathsRest="Roles"
      pathsIntro="Find a volunteer role that suits your time and skills."
      paths={paths}
      formTitle="Volunteer Registration"
      fields={[
        { label: "Full Name", placeholder: "Enter your full name", wide: true },
        { label: "Email Address", placeholder: "Enter your email", type: "email" },
        { label: "Phone Number", placeholder: "Enter your phone number", type: "tel" },
        { label: "City", placeholder: "Enter your city" },
        {
          label: "Preferred Volunteer Role",
          type: "select",
          placeholder: "Choose a role",
          options: ["Field Volunteer", "Teaching Volunteer", "Event Volunteer", "Social Media Volunteer", "Not sure yet"],
        },
        { label: "Availability", type: "select", placeholder: "Choose your availability", options: ["Weekdays", "Weekends", "Both"] },
        { label: "Approximate Hours per Month", placeholder: "e.g. 8", type: "number" },
        { label: "Relevant Skills or Experience", placeholder: "Teaching, first aid, photography, languages…", type: "textarea", wide: true, optional: true },
      ]}
      extraConsent={{
        name: "Safeguarding Acknowledgement",
        text: "If my role involves children, I agree to follow the Foundation’s safeguarding guidelines and to any background checks required before I start.",
      }}
      source="volunteer"
      submitLabel="Apply to Volunteer"
      closing={{
        title: "Volunteer Opportunities",
        body: "Join us as we build meaningful opportunities to support education, health, nutrition, and community development.",
        ctaLabel: "Apply to Volunteer",
      }}
    />
  );
}
