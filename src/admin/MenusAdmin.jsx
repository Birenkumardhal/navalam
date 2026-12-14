import { useCallback, useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";
import { useConfirm, useToast } from "@/admin/feedback";
import { ErrorNote, LoadingBlock, fieldClass } from "@/admin/ui";
import { OUTDATED_SERVER } from "@/admin/permissions";
import {
  MAX_DEPTH,
  addItems,
  canIndent,
  canOutdent,
  count,
  flatten,
  indentItem,
  makeItem,
  moveItem,
  normalise,
  outdentItem,
  removeItem,
  updateItem,
} from "@/admin/menuTree";

// Pages of the website that can be added to a menu with one click.
const SITE_PAGES = [
  ["Home", "/"],
  ["About Us / Our Story", "/about"],
  ["Vision", "/about/vision"],
  ["Mission", "/about/mission"],
  ["Leadership", "/about/leadership"],
  ["Impact and News", "/about/impact-news"],
  ["Our Causes", "/programs"],
  ["Education Support", "/programs/education-support"],
  ["Education for All", "/programs/education-for-all"],
  ["Child Welfare and Care", "/programs/child-welfare-care"],
  ["Health and Wellness", "/programs/health-wellness"],
  ["Healthcare Assistance", "/programs/healthcare-assistance"],
  ["Nutrition Support", "/programs/supplying-nutrition"],
  ["Food Distribution", "/programs/food-distribution-drive"],
  ["Supporting Farmers", "/programs/supporting-farmers"],
  ["Women's Empowerment", "/programs/women-empowerment"],
  ["Community Development", "/programs/community-development"],
  ["Community Support", "/programs/community-support"],
  ["Environmental Initiatives", "/programs/environmental-initiatives"],
  ["Get Involved", "/get-involved"],
  ["Volunteer", "/get-involved/volunteer"],
  ["Partner With Us", "/get-involved/partner-with-us"],
  ["Corporate Partnerships (CSR)", "/get-involved/csr"],
  ["Become a Trustee", "/get-involved/become-a-trustee"],
  ["Donate", "/donate"],
  ["One-time Donation", "/donate/one-time"],
  ["Monthly Giving", "/donate/monthly-giving"],
  ["In-kind Support", "/donate/in-kind-support"],
  ["Bank Transfer Details", "/donate/bank-details"],
  ["Blogs", "/blog"],
  ["Contact", "/contact"],
  ["Privacy Policy", "/privacy-policy-terms"],
  ["Terms of Use", "/terms-of-use"],
  ["Refund Policy", "/refund-policy"],
  ["Site Credits", "/site-credits"],
].map(([label, url]) => ({ label, url, kind: "Page" }));

function Icon({ d, className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const icons = {
  up: "M12 19V5M6 11l6-6 6 6",
  down: "M12 5v14M6 13l6 6 6-6",
  indent: "M4 6h16M10 12h10M10 18h10M4 10l3 2-3 2",
  outdent: "M4 6h16M10 12h10M10 18h10M7 10l-3 2 3 2",
  trash: "M5 7h14M10 11v6M14 11v6M6 7l1 12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-12M9 7V4h6v3",
  chevron: "M9 6l6 6-6 6",
  list: "M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01",
  pin: "M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10zm0-8a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  page: "M6 3h9l5 5v13H6V3zm8 0v6h6",
  link: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
  tree: "M12 3v6M5 15v-3h14v3M3 15h4v4H3zM10 15h4v4h-4zM17 15h4v4h-4zM9 3h6v6H9z",
  plus: "M12 5v14M5 12h14",
};

function Card({ icon, title, children, aside, className = "" }) {
  return (
    <section className={`rounded-3xl border border-black/5 bg-white p-5 shadow-[0_12px_40px_rgba(20,32,23,0.05)] sm:p-6 ${className}`}>
      {title ? (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-black/5 pb-4">
          <h2 className="flex items-center gap-2.5 font-[family-name:var(--font-poppins)] text-lg text-[#142017]">
            {icon ? <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#e7f4d4] text-[#3f6212]"><Icon d={icons[icon]} /></span> : null}
            {title}
          </h2>
          {aside}
        </div>
      ) : null}
      {children}
    </section>
  );
}

function ToolButton({ label, icon, onClick, disabled, danger }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={`grid h-9 w-9 place-items-center rounded-xl border border-[#e4dfd4] bg-white transition disabled:cursor-not-allowed disabled:opacity-30 ${
        danger ? "text-[#b42318] hover:border-[#b42318] hover:bg-[#fef3f2]" : "text-[#142017] hover:border-[#142017]"
      }`}
    >
      <Icon d={icons[icon]} />
    </button>
  );
}

function ItemRow({ item, depth, index, siblings, tree, expanded, onToggle, onChange, onMove, onIndent, onOutdent, onRemove }) {
  const open = expanded.has(item.id);
  const childCount = count(item.children);
  return (
    <li className={`rounded-2xl border ${open ? "border-[#cfe3ad] bg-[#fbfdf7]" : "border-[#ece8de] bg-[#fbfaf6]"}`}>
      <div className="flex items-center gap-2 px-3 py-2.5 sm:px-4">
        <button type="button" onClick={() => onToggle(item.id)} aria-expanded={open} className="flex min-w-0 flex-1 items-center gap-2 text-left">
          <Icon d={icons.chevron} className={`h-4 w-4 shrink-0 text-[#667085] transition ${open ? "rotate-90" : ""}`} />
          <span className="truncate font-medium text-[#142017]">{item.label || "Untitled item"}</span>
          {childCount ? <span className="shrink-0 rounded-full bg-[#ece8de] px-2 py-0.5 text-[11px] font-semibold text-[#667085]">{childCount}</span> : null}
          {item.target === "_blank" ? <span className="hidden shrink-0 text-[11px] text-[#98a2b3] sm:inline">new tab</span> : null}
        </button>
        <div className="flex shrink-0 items-center gap-1.5">
          <ToolButton label="Move up" icon="up" disabled={index === 0} onClick={() => onMove(item.id, -1)} />
          <ToolButton label="Move down" icon="down" disabled={index === siblings - 1} onClick={() => onMove(item.id, 1)} />
          <ToolButton label="Indent (make it a sub-item of the item above)" icon="indent" disabled={!canIndent(tree, item.id)} onClick={() => onIndent(item.id)} />
          <ToolButton label="Outdent (move up one level)" icon="outdent" disabled={!canOutdent(tree, item.id)} onClick={() => onOutdent(item.id)} />
          <ToolButton label="Delete item" icon="trash" danger onClick={() => onRemove(item)} />
        </div>
      </div>
      {open ? (
        <div className="admin-enter border-t border-black/5 px-3 pb-4 pt-3 sm:px-4">
          <div className="grid gap-3 md:grid-cols-[1fr_1.2fr_170px]">
            <label className="block text-sm font-medium text-[#344054]">
              Navigation label
              <input className={fieldClass} value={item.label} maxLength={80} onChange={(event) => onChange(item.id, { label: event.target.value })} />
            </label>
            <label className="block text-sm font-medium text-[#344054]">
              URL
              <input className={fieldClass} value={item.url} placeholder="/contact or https://…" onChange={(event) => onChange(item.id, { url: event.target.value })} />
            </label>
            <label className="block text-sm font-medium text-[#344054]">
              Open in
              <select className={fieldClass} value={item.target} onChange={(event) => onChange(item.id, { target: event.target.value })}>
                <option value="_self">Same tab</option>
                <option value="_blank">New tab</option>
              </select>
            </label>
          </div>
          {depth === 2 && item.children.length ? (
            <label className="mt-3 inline-flex items-center gap-2 text-sm text-[#344054]">
              <input type="checkbox" className="h-4 w-4 accent-[#80b230]" checked={item.highlight} onChange={(event) => onChange(item.id, { highlight: event.target.checked })} />
              Highlight this column (green background, like “All Causes”)
            </label>
          ) : null}
          {depth === 2 && item.children.length ? (
            <p className="mt-2 text-xs leading-5 text-[#667085]">In the header this item is shown as a column heading, and its sub-items as the links under it.</p>
          ) : null}
          {item.children.length ? (
            <ul className="mt-4 space-y-2.5 border-l-2 border-[#dfe9cc] pl-3 sm:pl-4">
              {item.children.map((child, childIndex) => (
                <ItemRow
                  key={child.id}
                  item={child}
                  depth={depth + 1}
                  index={childIndex}
                  siblings={item.children.length}
                  tree={tree}
                  expanded={expanded}
                  onToggle={onToggle}
                  onChange={onChange}
                  onMove={onMove}
                  onIndent={onIndent}
                  onOutdent={onOutdent}
                  onRemove={onRemove}
                />
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}
    </li>
  );
}

export function MenusAdmin() {
  const toast = useToast();
  const confirm = useConfirm();
  const [menus, setMenus] = useState(null);
  const [selectedId, setSelectedId] = useState("");
  const [menu, setMenu] = useState(null);
  const [items, setItems] = useState([]);
  const [dirty, setDirty] = useState(false);
  const [loadingMenu, setLoadingMenu] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [newName, setNewName] = useState("");
  const [creating, setCreating] = useState(false);
  const [parentId, setParentId] = useState("");
  const [expanded, setExpanded] = useState(() => new Set());
  const [pages, setPages] = useState(SITE_PAGES);
  const [pageQuery, setPageQuery] = useState("");
  const [picked, setPicked] = useState(() => new Set());
  const [custom, setCustom] = useState({ url: "", label: "" });

  const loadList = useCallback(async (preferId) => {
    const data = await api("/api/admin/menus");
    setMenus(data.menus);
    const next = data.menus.find((item) => item.id === preferId) || data.menus[0];
    return next?.id || "";
  }, []);

  useEffect(() => {
    loadList()
      .then((id) => setSelectedId(id))
      .catch((err) => {
        setMenus([]);
        setError(err.status === 404 ? OUTDATED_SERVER : err.message);
      });
    // Published causes and stories can be added like pages.
    Promise.allSettled([api("/api/causes?limit=50"), api("/api/posts?limit=50")]).then(([causes, posts]) => {
      const extra = [];
      if (causes.status === "fulfilled") {
        for (const cause of causes.value.causes || []) extra.push({ label: cause.title, url: `/causes/${cause.slug}`, kind: "Cause" });
      }
      if (posts.status === "fulfilled") {
        for (const post of posts.value.posts || []) extra.push({ label: post.title, url: `/blog/${post.slug}`, kind: "Blog" });
      }
      if (extra.length) setPages([...SITE_PAGES, ...extra]);
    });
  }, [loadList]);

  useEffect(() => {
    if (!selectedId) {
      setMenu(null);
      setItems([]);
      return undefined;
    }
    let active = true;
    setLoadingMenu(true);
    setError("");
    api(`/api/admin/menus/${selectedId}`)
      .then((data) => {
        if (!active) return;
        setMenu({ name: data.menu.name, slug: data.menu.slug });
        setItems(normalise(data.menu.items));
        setDirty(false);
        setParentId("");
        setExpanded(new Set());
      })
      .catch((err) => active && setError(err.message))
      .finally(() => active && setLoadingMenu(false));
    return () => {
      active = false;
    };
  }, [selectedId]);

  useEffect(() => {
    if (!dirty) return undefined;
    function warn(event) {
      event.preventDefault();
      event.returnValue = "";
    }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function change(next) {
    setItems(next);
    setDirty(true);
  }

  const flat = useMemo(() => flatten(items), [items]);
  // New items can go under any item that still has room for one more level.
  const parentOptions = flat.filter(({ depth }) => depth < MAX_DEPTH);
  const visiblePages = pages.filter((page) => {
    const query = pageQuery.trim().toLowerCase();
    return !query || page.label.toLowerCase().includes(query) || page.url.toLowerCase().includes(query);
  });

  async function selectMenu(id) {
    if (id === selectedId) return;
    if (dirty && !(await confirm("You have unsaved changes to this menu. Switch menus and discard them?"))) return;
    setSelectedId(id);
  }

  async function createMenu(event) {
    event.preventDefault();
    const name = newName.trim();
    if (!name) return;
    if (dirty && !(await confirm("You have unsaved changes to this menu. Create a new menu and discard them?"))) return;
    setCreating(true);
    try {
      const data = await api("/api/admin/menus", { method: "POST", body: JSON.stringify({ name }) });
      setNewName("");
      await loadList(data.menu.id);
      setSelectedId(data.menu.id);
      toast.success(`“${data.menu.name}” created. Add items and save.`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setCreating(false);
    }
  }

  function addToMenu(newItems) {
    if (!newItems.length) return;
    change(addItems(items, parentId, newItems));
    if (parentId) setExpanded((current) => new Set([...current, parentId]));
    toast.success(`${newItems.length === 1 ? "1 item" : `${newItems.length} items`} added. Remember to save the menu.`);
  }

  function addPages() {
    const chosen = visiblePages.filter((page) => picked.has(page.url + page.label));
    addToMenu(chosen.map((page) => makeItem(page.label, page.url)));
    setPicked(new Set());
  }

  function addCustom(event) {
    event.preventDefault();
    const url = custom.url.trim();
    const label = custom.label.trim();
    if (!url || !label) {
      toast.error("Add both a URL and the link text.");
      return;
    }
    addToMenu([makeItem(label, url, /^https?:\/\//i.test(url) ? "_blank" : "_self")]);
    setCustom({ url: "", label: "" });
  }

  async function remove(item) {
    const childCount = count(item.children);
    const message = childCount
      ? `Delete “${item.label}” and its ${childCount} sub-item${childCount === 1 ? "" : "s"}?`
      : `Delete “${item.label}” from this menu?`;
    if (!(await confirm(message))) return;
    change(removeItem(items, item.id));
    if (parentId && !flatten(removeItem(items, item.id)).some(({ item: entry }) => entry.id === parentId)) setParentId("");
  }

  async function save() {
    if (!menu) return;
    setSaving(true);
    try {
      const data = await api(`/api/admin/menus/${selectedId}`, {
        method: "PUT",
        body: JSON.stringify({ name: menu.name, slug: menu.slug, items }),
      });
      setMenu({ name: data.menu.name, slug: data.menu.slug });
      setItems(normalise(data.menu.items));
      setDirty(false);
      await loadList(selectedId);
      toast.success("Menu saved. The website shows the new menu on the next page load.");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function deleteMenu() {
    if (!menu) return;
    const warning = ["primary", "footer", "footer-legal"].includes(menu.slug)
      ? ` The website will go back to its built-in ${menu.slug === "primary" ? "header" : "footer"} links.`
      : "";
    if (!(await confirm(`Delete the menu “${menu.name}”?${warning}`))) return;
    try {
      await api(`/api/admin/menus/${selectedId}`, { method: "DELETE" });
      setDirty(false);
      const nextId = await loadList();
      setSelectedId(nextId);
      toast.success("Menu deleted.");
    } catch (err) {
      toast.error(err.message);
    }
  }

  if (!menus && !error) return <LoadingBlock label="Loading menus…" />;

  const total = count(items);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-[family-name:var(--font-poppins)] text-3xl text-[#142017]">Menus</h1>
        <p className="mt-1 max-w-2xl text-sm leading-6 text-[#667085]">Build the header and footer navigation: add pages or custom links, nest them, reorder them, and save to publish to the website.</p>
      </div>

      <Card>
        <form onSubmit={createMenu} className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <label className="block flex-1 text-sm font-medium text-[#344054]">
            Create a new menu
            <input className={fieldClass} value={newName} maxLength={80} placeholder="e.g. Primary Menu" onChange={(event) => setNewName(event.target.value)} />
          </label>
          <button type="submit" disabled={creating || !newName.trim()} className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#142017] px-6 text-sm font-medium text-white transition hover:bg-[#243528] disabled:opacity-50">
            {creating ? <span className="admin-spinner h-4 w-4 border-2 border-white/30" aria-hidden="true" /> : <Icon d={icons.plus} />}
            Create Menu
          </button>
        </form>
      </Card>

      <ErrorNote>{error}</ErrorNote>

      <div className="grid items-start gap-5 xl:grid-cols-[340px_minmax(0,1fr)]">
        <div className="space-y-5">
          <Card icon="list" title="Select menu">
            <select className={fieldClass} value={selectedId} onChange={(event) => selectMenu(event.target.value)} disabled={!menus?.length}>
              {!menus?.length ? <option value="">No menus yet</option> : null}
              {(menus || []).map((item) => (
                <option key={item.id} value={item.id}>{item.name} ({item.count})</option>
              ))}
            </select>
            <p className="mt-2 text-xs leading-5 text-[#667085]">
              The website uses slug <b>primary</b> (or <b>primary-menu</b>) for the header, <b>footer</b> for the footer columns and <b>footer-legal</b> for the links at the very bottom. If a menu is empty or missing, the built-in links are shown.
            </p>
          </Card>

          <Card icon="pin" title="Add location">
            <label className="block text-sm font-medium text-[#344054]">
              Add new items under
              <select className={fieldClass} value={parentId} onChange={(event) => setParentId(event.target.value)} disabled={!menu}>
                <option value="">Top level (end of menu)</option>
                {parentOptions.map(({ item, depth }) => (
                  <option key={item.id} value={item.id}>{`${"— ".repeat(depth - 1)}${item.label || "Untitled item"}`}</option>
                ))}
              </select>
            </label>
            <p className="mt-2 text-xs leading-5 text-[#667085]">Choose any existing item to nest new links under it, or keep top level. Menus go up to {MAX_DEPTH} levels deep.</p>
          </Card>

          <Card icon="page" title="Pages">
            <input className={fieldClass} value={pageQuery} placeholder="Search pages, causes and blogs" onChange={(event) => setPageQuery(event.target.value)} />
            <ul className="mt-3 max-h-72 space-y-2 overflow-y-auto pr-1">
              {visiblePages.map((page) => {
                const key = page.url + page.label;
                return (
                  <li key={key}>
                    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#ece8de] px-3 py-2.5 transition hover:border-[#80b230]">
                      <input
                        type="checkbox"
                        className="mt-1 h-4 w-4 accent-[#80b230]"
                        checked={picked.has(key)}
                        onChange={(event) => {
                          setPicked((current) => {
                            const next = new Set(current);
                            if (event.target.checked) next.add(key);
                            else next.delete(key);
                            return next;
                          });
                        }}
                      />
                      <span className="min-w-0">
                        <span className="block text-sm text-[#142017]">{page.label}</span>
                        <span className="block truncate text-xs text-[#98a2b3]">{page.kind !== "Page" ? `${page.kind} · ` : ""}{page.url}</span>
                      </span>
                    </label>
                  </li>
                );
              })}
              {!visiblePages.length ? <li className="py-4 text-center text-sm text-[#98a2b3]">No pages match.</li> : null}
            </ul>
            <button type="button" onClick={addPages} disabled={!menu || !picked.size} className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#80b230] text-sm font-medium text-white transition hover:bg-[#6c9a26] disabled:opacity-50">
              <Icon d={icons.plus} /> Add to Menu{picked.size ? ` (${picked.size})` : ""}
            </button>
          </Card>

          <Card icon="link" title="Custom links">
            <form onSubmit={addCustom} className="space-y-3">
              <label className="block text-sm font-medium text-[#344054]">
                URL
                <input className={fieldClass} value={custom.url} placeholder="/contact or https://…" onChange={(event) => setCustom({ ...custom, url: event.target.value })} />
              </label>
              <label className="block text-sm font-medium text-[#344054]">
                Link text
                <input className={fieldClass} value={custom.label} maxLength={80} placeholder="Contact us" onChange={(event) => setCustom({ ...custom, label: event.target.value })} />
              </label>
              <button type="submit" disabled={!menu} className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#142017] text-sm font-medium text-white transition hover:bg-[#243528] disabled:opacity-50">
                <Icon d={icons.plus} /> Add to Menu
              </button>
            </form>
          </Card>
        </div>

        <Card
          icon="tree"
          title="Menu structure"
          aside={
            menu ? (
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#98a2b3]">{total} item{total === 1 ? "" : "s"}</span>
                <button type="button" onClick={() => setExpanded(new Set(flat.map(({ item }) => item.id)))} className="rounded-full border border-[#e4dfd4] px-3 py-1.5 text-xs font-medium text-[#142017] transition hover:border-[#142017]">Expand all</button>
                <button type="button" onClick={() => setExpanded(new Set())} className="rounded-full border border-[#e4dfd4] px-3 py-1.5 text-xs font-medium text-[#142017] transition hover:border-[#142017]">Collapse all</button>
              </div>
            ) : null
          }
        >
          {loadingMenu ? (
            <LoadingBlock label="Loading menu…" />
          ) : !menu ? (
            <p className="py-10 text-center text-sm text-[#667085]">Create a menu above to start.</p>
          ) : (
            <>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block text-sm font-medium text-[#344054]">
                  Menu name
                  <input className={fieldClass} value={menu.name} maxLength={80} onChange={(event) => { setMenu({ ...menu, name: event.target.value }); setDirty(true); }} />
                </label>
                <label className="block text-sm font-medium text-[#344054]">
                  Menu slug
                  <input className={fieldClass} value={menu.slug} maxLength={80} onChange={(event) => { setMenu({ ...menu, slug: event.target.value }); setDirty(true); }} />
                </label>
              </div>

              {items.length ? (
                <ul className="mt-5 space-y-2.5">
                  {items.map((item, index) => (
                    <ItemRow
                      key={item.id}
                      item={item}
                      depth={1}
                      index={index}
                      siblings={items.length}
                      tree={items}
                      expanded={expanded}
                      onToggle={(id) => setExpanded((current) => {
                        const next = new Set(current);
                        if (next.has(id)) next.delete(id);
                        else next.add(id);
                        return next;
                      })}
                      onChange={(id, patch) => change(updateItem(items, id, patch))}
                      onMove={(id, step) => change(moveItem(items, id, step))}
                      onIndent={(id) => {
                        const next = indentItem(items, id);
                        change(next);
                        // Open the new parent so the moved item stays visible.
                        const parent = flatten(next).find(({ item: entry }) => entry.children.some((child) => child.id === id));
                        if (parent) setExpanded((current) => new Set([...current, parent.item.id]));
                      }}
                      onOutdent={(id) => change(outdentItem(items, id))}
                      onRemove={remove}
                    />
                  ))}
                </ul>
              ) : (
                <div className="mt-5 rounded-2xl border border-dashed border-[#d9d4c7] px-6 py-10 text-center text-sm text-[#667085]">
                  This menu is empty. Add pages or custom links from the left. While it is empty, the website keeps showing its built-in links.
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-black/5 pt-5">
                {dirty ? <span className="mr-auto text-xs font-medium text-[#b54708]">Unsaved changes</span> : null}
                <button type="button" onClick={deleteMenu} className="inline-flex h-11 items-center rounded-full border border-[#e4dfd4] px-5 text-sm text-[#b42318] transition hover:border-[#b42318]">Delete Menu</button>
                <button type="button" onClick={save} disabled={saving} className="inline-flex h-11 items-center gap-2 rounded-full bg-[#142017] px-6 text-sm font-medium text-white transition hover:bg-[#243528] disabled:opacity-60">
                  {saving ? <span className="admin-spinner h-4 w-4 border-2 border-white/30" aria-hidden="true" /> : null}
                  {saving ? "Saving…" : "Save Menu"}
                </button>
              </div>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
