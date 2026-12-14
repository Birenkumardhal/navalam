import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { defaultMenu } from "@/lib/defaultMenus";

// Menus edited in Admin → Menus. The built-in menu shows first and stays whenever
// the API has no items for that menu or cannot be reached, so navigation never disappears.

const cache = new Map();
const pending = new Map();
const listeners = new Map();

function fallback(slug) {
  return defaultMenu(slug)?.items || [];
}

function usable(items) {
  return Array.isArray(items) && items.some((item) => item && String(item.label || "").trim());
}

function load(slug) {
  if (pending.has(slug)) return pending.get(slug);
  const request = api(`/api/menus/${encodeURIComponent(slug)}`, { timeout: 20000 })
    .then((data) => (usable(data?.menu?.items) ? data.menu.items : fallback(slug)))
    .catch(() => fallback(slug))
    .then((items) => {
      cache.set(slug, items);
      (listeners.get(slug) || new Set()).forEach((listener) => listener(items));
      return items;
    });
  pending.set(slug, request);
  return request;
}

/** Items of a menu by slug ("primary", "footer", "footer-legal"). */
export function useMenu(slug) {
  const [items, setItems] = useState(() => cache.get(slug) || fallback(slug));
  useEffect(() => {
    if (!listeners.has(slug)) listeners.set(slug, new Set());
    const set = listeners.get(slug);
    set.add(setItems);
    if (cache.has(slug)) setItems(cache.get(slug));
    else load(slug);
    return () => set.delete(setItems);
  }, [slug]);
  return items;
}

export function isExternal(url) {
  return /^(https?:|mailto:|tel:)/i.test(String(url || ""));
}

/** Props for a menu link: opens in a new tab when the admin chose that. */
export function linkProps(item) {
  return item?.target === "_blank" ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

/**
 * Header shape used by SiteHeader: level-2 items with children become titled columns,
 * neighbouring level-2 links are grouped into an untitled column.
 */
export function toHeaderNav(items) {
  const top = (items || []).filter((item) => item?.label);
  return top.map((item, index) => {
    const children = (item.children || []).filter((child) => child?.label);
    const base = { label: item.label, href: item.url || "#", target: item.target, key: item.id || `${item.label}-${index}` };
    if (!children.length) return base;
    const groups = [];
    let loose = null;
    for (const child of children) {
      const grand = (child.children || []).filter((entry) => entry?.label);
      if (grand.length) {
        loose = null;
        groups.push({
          title: child.label,
          featured: Boolean(child.highlight),
          children: grand.map((entry) => ({ label: entry.label, href: entry.url || "#", target: entry.target })),
        });
      } else {
        if (!loose) {
          loose = { title: "", featured: false, children: [] };
          groups.push(loose);
        }
        loose.children.push({ label: child.label, href: child.url || "#", target: child.target });
      }
    }
    const mega = groups.length >= 3;
    return {
      ...base,
      groups,
      layout: mega ? "mega" : undefined,
      align: !mega && index >= Math.ceil(top.length / 2) ? "right" : undefined,
    };
  });
}

/** Footer columns: level-1 items are column titles, their children are the links. */
export function toFooterColumns(items) {
  return (items || [])
    .filter((item) => item?.label)
    .map((item, index) => ({
      key: item.id || `${item.label}-${index}`,
      title: item.label,
      links: (item.children || [])
        .filter((child) => child?.label)
        .map((child) => ({ label: child.label, href: child.url || "#", external: child.target === "_blank" })),
    }))
    .filter((column) => column.links.length);
}
