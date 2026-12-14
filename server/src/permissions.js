export const MODULES = [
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

export const ALL_KEYS = MODULES.map((item) => item.key);
export const DEFAULT_ACCESS = ["dashboard", "posts", "leads", "causes", "donations"];

export function resolveAccess(user) {
  if (!user) return [];
  if (user.role === "super_admin") return [...ALL_KEYS];
  const picked = (Array.isArray(user.access) ? user.access : []).filter((key) => ALL_KEYS.includes(key));
  return picked.length ? picked : [...DEFAULT_ACCESS];
}

export function hasModule(user, key) {
  return resolveAccess(user).includes(key);
}

export function accessFromBody(body, role) {
  if (role === "super_admin") return [...ALL_KEYS];
  const picked = (Array.isArray(body?.access) ? body.access : []).filter((key) => ALL_KEYS.includes(key));
  return picked.length ? picked : [...DEFAULT_ACCESS];
}
