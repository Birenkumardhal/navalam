import { LegalDocumentPage } from "@/components/sections/legal/LegalDocumentPage";

const sections = [
  {
    title: "1. This Website",
    type: "paragraph",
    content:
      "The Navalam Foundation website presents the foundation’s programs, news, and ways to take part. The pages, layout, and written material on this site belong to Navalam Foundation unless a credit below says otherwise.",
  },
  {
    title: "2. Photographs and Icons",
    type: "paragraph",
    content:
      "Photographs and icons are used to explain programs and community work. They may not be copied for another organization without written permission from Navalam Foundation.",
  },
  {
    title: "3. Questions",
    type: "paragraph",
    content:
      "Credit or permission questions can be sent through the Contact Us page or to the email address shown on that page.",
  },
];

export function SiteCreditsPage() {
  return (
    <LegalDocumentPage
      titleLead="Site"
      titleRest="Credits"
      updated="15/10/2026"
      sections={sections}
    />
  );
}
