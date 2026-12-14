// Same list as server/src/permissions.js. Used only if the server is too old to send it.
export const FALLBACK_MODULES = [
  { key: "dashboard", label: "Dashboard", description: "Overview of stories, enquiries, causes, and gifts." },
  { key: "posts", label: "Blogs", description: "Write, edit, and publish stories." },
  { key: "leads", label: "Leads", description: "Add and follow enquiries from the website." },
  { key: "causes", label: "Our Causes", description: "Update programs, goals, and progress." },
  { key: "donations", label: "Donations", description: "View gifts, donors, and payment status." },
  { key: "menus", label: "Menus", description: "Edit the header and footer navigation menus." },
  { key: "settings", label: "Settings", description: "Edit the home slider, legal and contact details, bank details, and social links." },
  { key: "team", label: "Team", description: "Add teammates and choose which menus they can open." },
  { key: "audit", label: "Audit", description: "Review sign-ins and changes." },
];

export const OUTDATED_SERVER = "The website's server is running an older version that does not have this feature yet. Redeploy the API server (see CHANGES-round11.md), then reload this page.";

export const DEFAULT_ACCESS = ["dashboard", "posts", "leads", "causes", "donations"];

export function canAccess(user, key) {
  if (!user) return false;
  if (user.role === "super_admin") return true;
  const list = Array.isArray(user.access) && user.access.length ? user.access : DEFAULT_ACCESS;
  return list.includes(key);
}
