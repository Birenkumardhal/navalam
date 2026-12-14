import { Menu } from "../models/index.js";
import { recordAudit } from "../services/audit.js";
import { cleanMenu } from "../services/menus.js";
import { httpError } from "../utils/slug.js";

// "primary" and "primary-menu" both mean the header menu, like the reference design.
const ALIASES = { "primary-menu": "primary", header: "primary", "header-menu": "primary", "footer-menu": "footer" };

function countItems(items) {
  return (items || []).reduce((sum, item) => sum + 1 + countItems(item.children), 0);
}

function summary(menu) {
  return { id: String(menu._id), name: menu.name, slug: menu.slug, count: countItems(menu.items), updatedAt: menu.updatedAt };
}

export async function publicMenu(req, res) {
  const slug = String(req.params.slug || "").toLowerCase();
  const menu = await Menu.findOne({ slug: { $in: [slug, ALIASES[slug]].filter(Boolean) } }).lean();
  res.set("Cache-Control", "public, max-age=60");
  // An unknown or empty menu returns an empty list, so the site keeps its built-in menu.
  res.json({ menu: menu ? { name: menu.name, slug: menu.slug, items: menu.items || [] } : null });
}

export async function listMenus(_req, res) {
  const menus = await Menu.find().sort({ createdAt: 1 }).lean();
  res.json({ menus: menus.map(summary) });
}

export async function getMenu(req, res) {
  const menu = await Menu.findById(req.params.id);
  if (!menu) throw httpError(404, "Menu not found.");
  res.json({ menu });
}

export async function createMenu(req, res) {
  const data = cleanMenu({ ...req.body, items: [] });
  if (await Menu.exists({ slug: data.slug })) throw httpError(400, "A menu with that slug already exists.");
  const menu = await Menu.create(data);
  await recordAudit(req, "create", "menu", menu._id, menu.name);
  res.status(201).json({ menu });
}

export async function updateMenu(req, res) {
  const menu = await Menu.findById(req.params.id);
  if (!menu) throw httpError(404, "Menu not found.");
  const data = cleanMenu(req.body);
  if (data.slug !== menu.slug && await Menu.exists({ slug: data.slug })) throw httpError(400, "A menu with that slug already exists.");
  menu.name = data.name;
  menu.slug = data.slug;
  menu.items = data.items;
  menu.markModified("items");
  await menu.save();
  await recordAudit(req, "update", "menu", menu._id, `${menu.name} (${countItems(menu.items)} items)`);
  res.json({ menu });
}

export async function deleteMenu(req, res) {
  const menu = await Menu.findByIdAndDelete(req.params.id);
  if (!menu) throw httpError(404, "Menu not found.");
  await recordAudit(req, "delete", "menu", menu._id, menu.name);
  res.json({ ok: true });
}
