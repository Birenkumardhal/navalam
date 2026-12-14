// The site's built-in menus. Used in two places:
// - the server seeds them into the database the first time it starts (Admin → Menus), and
// - the website falls back to them whenever the menu API returns nothing or cannot be reached.
// Plain data only (no JSX or "@/" imports) so Node can import this file too.
//
// Each item: { label, url, target: "_self" | "_blank", highlight?: boolean, children?: [] }.
// Header ("primary"): level 1 = top links, level 2 = a link or a column heading, level 3 = links in a column.
// Footer ("footer"): level 1 = column titles, level 2 = links. Footer bottom ("footer-legal"): flat links.

const link = (label, url, extra = {}) => ({ label, url, target: "_self", ...extra });

export const MENU_SLUGS = {
  header: "primary",
  footer: "footer",
  legal: "footer-legal",
};

export const DEFAULT_MENUS = [
  {
    name: "Primary Menu",
    slug: MENU_SLUGS.header,
    items: [
      link("Home", "/"),
      link("About Us", "/about", {
        children: [
          link("Our Story", "/about"),
          link("Vision", "/about/vision"),
          link("Mission", "/about/mission"),
          link("Leadership", "/about/leadership"),
          link("Impact and News", "/about/impact-news"),
        ],
      }),
      link("Our Causes", "/programs", {
        children: [
          link("All Causes", "/programs", { highlight: true, children: [link("View all causes", "/programs")] }),
          link("Education and Child Welfare", "/programs", {
            children: [
              link("Education Support", "/programs/education-support"),
              link("Education for All", "/programs/education-for-all"),
              link("Child Welfare and Care", "/programs/child-welfare-care"),
            ],
          }),
          link("Health and Nutrition", "/programs", {
            children: [
              link("Health and Wellness", "/programs/health-wellness"),
              link("Healthcare Assistance", "/programs/healthcare-assistance"),
              link("Nutrition Support", "/programs/supplying-nutrition"),
              link("Food Distribution", "/programs/food-distribution-drive"),
            ],
          }),
          link("Livelihoods and Community", "/programs", {
            children: [
              link("Supporting Farmers", "/programs/supporting-farmers"),
              link("Women's Empowerment", "/programs/women-empowerment"),
              link("Community Development", "/programs/community-development"),
              link("Community Support", "/programs/community-support"),
              link("Environmental Initiatives", "/programs/environmental-initiatives"),
            ],
          }),
        ],
      }),
      link("Contact", "/contact"),
      link("Help", "/get-involved", {
        children: [
          link("Get Involved", "/get-involved", {
            children: [
              link("Volunteer", "/get-involved/volunteer"),
              link("Partner With Us", "/get-involved/partner-with-us"),
              link("Corporate Partnerships", "/get-involved/csr"),
              link("Become a Trustee", "/get-involved/become-a-trustee"),
            ],
          }),
          link("Ways to Support", "/donate", {
            children: [
              link("One-time Donation", "/donate/one-time"),
              link("Monthly Giving", "/donate/monthly-giving"),
              link("In-kind Support", "/donate/in-kind-support"),
              link("Bank Transfer Details", "/donate/bank-details"),
            ],
          }),
        ],
      }),
      link("Blogs", "/blog"),
    ],
  },
  {
    name: "Footer Menu",
    slug: MENU_SLUGS.footer,
    items: [
      link("Company", "#", {
        children: [
          link("About Us", "/about"),
          link("Our Causes", "/programs"),
          link("Contact", "/contact"),
          link("Blog", "/blog"),
          link("Help", "/get-involved"),
        ],
      }),
      link("Get Help", "#", {
        children: [
          link("Donate", "/donate"),
          link("Volunteer", "/get-involved/volunteer"),
          link("Partner With Us", "/get-involved/partner-with-us"),
        ],
      }),
      link("Explore", "#", {
        children: [
          link("Blog", "/blog"),
          link("Impact and News", "/about/impact-news"),
          link("Education", "/programs/education-support"),
        ],
      }),
    ],
  },
  {
    name: "Footer Bottom Links",
    slug: MENU_SLUGS.legal,
    items: [
      link("Privacy Policy", "/privacy-policy-terms"),
      link("Terms of Use", "/terms-of-use"),
      link("Refund Policy", "/refund-policy"),
      link("Site Credits", "/site-credits"),
    ],
  },
];

export function defaultMenu(slug) {
  return DEFAULT_MENUS.find((menu) => menu.slug === slug) || null;
}
