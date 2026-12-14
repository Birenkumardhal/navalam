import { LegalDocumentPage } from "@/components/sections/legal/LegalDocumentPage";

const sections = [
  {
    title: "1. Acceptance of Terms",
    type: "paragraph",
    content:
      "By using this website, or by taking part in a donation, program, or activity of Navalam Foundation, you agree to these Terms and Conditions.",
  },
  {
    title: "2. About the NGO",
    type: "paragraph",
    content:
      "Navalam Foundation is a non-profit working in education, healthcare, nutrition, livelihoods, the environment, and community support. Its activities are carried out for public benefit.",
  },
  {
    title: "3. Donations",
    type: "list",
    items: [
      "Donations to Navalam Foundation are voluntary.",
      "A completed donation is generally not refundable. Duplicate charges, mistakes reported within 7 days, and unauthorized payments are reviewed under the Refund Policy.",
      "Funds are used for the foundation's programs and the administration those programs require.",
      "Donors may ask how a gift was applied.",
    ],
  },
  {
    title: "4. Use of Funds",
    type: "paragraph",
    content:
      "Navalam Foundation may use funds for programs, necessary administration, public updates, and legal or regulatory compliance.",
  },
  {
    title: "5. Volunteers and Participation",
    type: "list",
    items: [
      "Volunteers take part of their own free will.",
      "Navalam Foundation may accept or decline a volunteer application.",
      "Volunteers follow the foundation's instructions and conduct expectations while on a program.",
    ],
  },
  {
    title: "6. Intellectual Property",
    type: "paragraph",
    content:
      "The Navalam Foundation name, logo, text, and images on this website belong to the foundation. They may not be copied for another organization without written permission.",
  },
  {
    title: "7. Privacy Policy",
    type: "paragraph",
    content:
      "Names, contact details, and donation records sent through this website are used to respond, issue receipts, and run programs. They are not sold. They may be shared when the law requires it or when a payment partner must process a gift.",
  },
  {
    title: "8. Limitation of Liability",
    type: "paragraph",
    content:
      "Navalam Foundation is not liable for loss or inconvenience arising from use of the website or from taking part in a program, except where the law does not allow that limit.",
  },
  {
    title: "9. Changes to Terms",
    type: "paragraph",
    content:
      "Navalam Foundation may update these terms. The version published on this page is the one that applies.",
  },
  {
    title: "10. Governing Law",
    type: "paragraph",
    content:
      "These terms are governed by the laws of India. Disputes are subject to the courts that have jurisdiction where the foundation operates.",
  },
  {
    title: "11. Contact Information",
    type: "paragraph",
    content:
      "Questions about these terms can be sent through the Contact Us page or to the email address shown on that page.",
  },
];

export function TermsConditionsPage() {
  return (
    <LegalDocumentPage
      titleLead="Terms &"
      titleRest="Conditions"
      updated="15/10/2026"
      sections={sections}
    />
  );
}
