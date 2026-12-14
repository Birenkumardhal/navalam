import { randomBytes } from "node:crypto";
import { Menu, SiteSetting } from "../models/index.js";
import { DEFAULT_MENUS } from "../../../src/lib/defaultMenus.js";
import { httpError, slugify } from "../utils/slug.js";

export const MAX_DEPTH = 3;
const MAX_ITEMS = 300;

function newId() {
  return randomBytes(6).toString("hex");
}

/** Accepts "/path", "#", "#anchor", "https://…", "http://…", "mailto:…" and "tel:…". Anything else is refused. */
export function cleanUrl(value) {
  const text = String(value ?? "").trim().slice(0, 500);
  if (!text || text === "#") return "#";
  if (text.startsWith("/") && !text.startsWith("//")) return text;
  if (text.startsWith("#")) return text;
  if (/^https?:\/\/[^\s]+$/i.test(text)) return text;
  if (/^(mailto|tel):[^\s]+$/i.test(text)) return text;
  throw httpError(400, `"${text}" is not a valid link. Use a site path like /contact or a full https:// address.`);
}

/** Cleans a nested menu tree from the admin before it is stored. */
export function cleanItems(items, depth = 1, counter = { count: 0 }) {
  if (!Array.isArray(items)) return [];
  if (depth > MAX_DEPTH) throw httpError(400, `Menus can be nested at most ${MAX_DEPTH} levels deep.`);
  return items.map((item) => {
    counter.count += 1;
    if (counter.count > MAX_ITEMS) throw httpError(400, `A menu can hold at most ${MAX_ITEMS} items.`);
    const label = String(item?.label ?? "").trim().slice(0, 80);
    if (!label) throw httpError(400, "Every menu item needs a navigation label.");
    return {
      id: /^[a-z0-9]{6,24}$/i.test(String(item?.id || "")) ? String(item.id) : newId(),
      label,
      url: cleanUrl(item?.url),
      target: item?.target === "_blank" ? "_blank" : "_self",
      highlight: Boolean(item?.highlight),
      children: cleanItems(item?.children, depth + 1, counter),
    };
  });
}

export function cleanMenu(body) {
  const name = String(body?.name ?? "").trim().slice(0, 80);
  if (!name) throw httpError(400, "Give the menu a name.");
  const slug = slugify(body?.slug || name);
  if (!slug) throw httpError(400, "Give the menu a slug, for example primary-menu.");
  return { name, slug, items: cleanItems(body?.items) };
}

/** One-time: copy the menus that were hard-coded in the site into the database. */
export async function seedMenus() {
  const settings = await SiteSetting.findOne({ key: "site" }).lean();
  if (settings?.migrations?.includes("menus-v1")) return;
  for (const menu of DEFAULT_MENUS) {
    if (await Menu.exists({ slug: menu.slug })) continue;
    await Menu.create({ name: menu.name, slug: menu.slug, items: cleanItems(menu.items) });
  }
  await SiteSetting.updateOne({ key: "site" }, { $addToSet: { migrations: "menus-v1" } }, { upsert: true });
}
