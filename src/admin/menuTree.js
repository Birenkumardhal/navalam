// Pure helpers for editing a nested menu tree in Admin → Menus.
// A tree is [{ id, label, url, target, highlight, children: [] }].

export const MAX_DEPTH = 3;

export function newId() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}

export function makeItem(label, url, target = "_self") {
  return { id: newId(), label, url, target, highlight: false, children: [] };
}

/** Gives every item an id and a children array (menus seeded before ids existed are fixed here). */
export function normalise(items) {
  return (Array.isArray(items) ? items : []).map((item) => ({
    id: item.id || newId(),
    label: item.label || "",
    url: item.url || "#",
    target: item.target === "_blank" ? "_blank" : "_self",
    highlight: Boolean(item.highlight),
    children: normalise(item.children),
  }));
}

export function count(items) {
  return items.reduce((sum, item) => sum + 1 + count(item.children), 0);
}

/** Depth of the deepest branch under an item, the item itself counting as 1. */
export function height(item) {
  return 1 + Math.max(0, ...item.children.map(height));
}

/** Flat list in display order: { item, depth, parentId }. */
export function flatten(items, depth = 1, parentId = null, out = []) {
  for (const item of items) {
    out.push({ item, depth, parentId });
    flatten(item.children, depth + 1, item.id, out);
  }
  return out;
}

/** Finds the sibling array holding an id and the item's position in it. */
function locate(items, id, parent = null) {
  const index = items.findIndex((item) => item.id === id);
  if (index >= 0) return { list: items, index, parent };
  for (const item of items) {
    const found = locate(item.children, id, item);
    if (found) return found;
  }
  return null;
}

function depthOf(items, id, depth = 1) {
  for (const item of items) {
    if (item.id === id) return depth;
    const inner = depthOf(item.children, id, depth + 1);
    if (inner) return inner;
  }
  return 0;
}

function clone(items) {
  return structuredClone(items);
}

export function updateItem(items, id, patch) {
  const next = clone(items);
  const found = locate(next, id);
  if (found) Object.assign(found.list[found.index], patch);
  return next;
}

export function removeItem(items, id) {
  const next = clone(items);
  const found = locate(next, id);
  if (found) found.list.splice(found.index, 1);
  return next;
}

export function moveItem(items, id, step) {
  const next = clone(items);
  const found = locate(next, id);
  if (!found) return items;
  const target = found.index + step;
  if (target < 0 || target >= found.list.length) return items;
  const [item] = found.list.splice(found.index, 1);
  found.list.splice(target, 0, item);
  return next;
}

/** Can the item become a child of the sibling above it? */
export function canIndent(items, id) {
  const found = locate(items, id);
  if (!found || found.index === 0) return false;
  return depthOf(items, id) + height(found.list[found.index]) <= MAX_DEPTH;
}

export function indentItem(items, id) {
  if (!canIndent(items, id)) return items;
  const next = clone(items);
  const found = locate(next, id);
  const [item] = found.list.splice(found.index, 1);
  found.list[found.index - 1].children.push(item);
  return next;
}

export function canOutdent(items, id) {
  return Boolean(locate(items, id)?.parent);
}

/** Moves the item up one level, placing it straight after its former parent. */
export function outdentItem(items, id) {
  const next = clone(items);
  const found = locate(next, id);
  if (!found?.parent) return items;
  const [item] = found.list.splice(found.index, 1);
  const parentSpot = locate(next, found.parent.id);
  parentSpot.list.splice(parentSpot.index + 1, 0, item);
  return next;
}

/** Adds items under a parent id, or at the end of the top level when parentId is empty. */
export function addItems(items, parentId, newItems) {
  const next = clone(items);
  if (!parentId) return [...next, ...newItems];
  const found = locate(next, parentId);
  if (!found) return [...next, ...newItems];
  found.list[found.index].children.push(...newItems);
  return next;
}
