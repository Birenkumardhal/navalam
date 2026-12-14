// The cause groups used everywhere on the site. Slugs match the causes in Admin → Our Causes.
export const causeGroups = [
  {
    slug: "education-child-welfare",
    title: "Education and Child Welfare",
    image: "/images/programs/education-support.png",
    summary: "Learning materials, volunteer guidance, and caring support so children can stay safe, healthy, and in school.",
    programs: [
      { label: "Education Support", href: "/programs/education-support" },
      { label: "Education for All", href: "/programs/education-for-all" },
      { label: "Child Welfare and Care", href: "/programs/child-welfare-care" },
    ],
  },
  {
    slug: "health-nutrition",
    title: "Health and Nutrition",
    image: "/images/programs/health-wellness.png",
    summary: "Preventive healthcare guidance, referrals, and nutritious food support for children and families.",
    programs: [
      { label: "Health and Wellness", href: "/programs/health-wellness" },
      { label: "Healthcare Assistance", href: "/programs/healthcare-assistance" },
      { label: "Nutrition Support", href: "/programs/supplying-nutrition" },
      { label: "Food and Nutrition Support", href: "/programs/food-distribution-drive" },
    ],
  },
  {
    slug: "livelihoods-empowerment",
    title: "Livelihoods and Empowerment",
    image: "/images/programs/supporting-farmers.png",
    summary: "Practical support for smallholder farmers and women building skills and livelihood opportunities.",
    programs: [
      { label: "Supporting Farmers", href: "/programs/supporting-farmers" },
      { label: "Women’s Empowerment", href: "/programs/women-empowerment" },
    ],
  },
  {
    slug: "community-development",
    title: "Community Development",
    image: "/images/programs/community-development.png",
    summary: "Local skills, youth engagement, shared spaces, and short-term support shaped with residents.",
    programs: [
      { label: "Community Development", href: "/programs/community-development" },
      { label: "Community Support Programmes", href: "/programs/community-support" },
    ],
  },
  {
    slug: "environmental-sustainability",
    title: "Environmental Sustainability",
    image: "/images/programs/environmental-initiatives.png",
    summary: "Tree planting, water awareness, and community clean-ups that protect the land, water, and air.",
    programs: [{ label: "Environmental Initiatives", href: "/programs/environmental-initiatives" }],
  },
];

export const GENERAL_FUND = { slug: "", title: "General Fund" };

/** Options for donation forms: General Fund first, then the five groups. */
export function causeOptions(liveCauses = []) {
  const live = new Map(liveCauses.map((cause) => [cause.slug, cause]));
  return [
    GENERAL_FUND,
    ...causeGroups.map((group) => ({ slug: group.slug, title: live.get(group.slug)?.title || group.title })),
  ];
}

/** Which group a program page belongs to, for "Donate to …" links. */
export function groupForProgram(href) {
  return causeGroups.find((group) => group.programs.some((program) => program.href === href)) || null;
}
