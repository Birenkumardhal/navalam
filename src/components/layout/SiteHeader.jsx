import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import Image from "@/components/ui/Image";
import Link from "@/components/ui/Link";
import { MENU_SLUGS } from "@/lib/defaultMenus";
import { linkProps, toHeaderNav, useMenu } from "@/lib/menus";

function ArrowRight() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-green" aria-hidden>
      <path d="M7.5 5 12.5 10 7.5 15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const megaCols = { 3: "grid-cols-3", 4: "grid-cols-4", 5: "grid-cols-5", 6: "grid-cols-6" };

function DropdownPanel({ item, pathname, onNavigate }) {
  if (item.layout === "mega") {
    return (
      <div className={`grid w-[min(1040px,calc(100vw-48px))] ${megaCols[item.groups.length] || "grid-cols-4"} rounded-[28px] border border-black/5 bg-white px-6 py-7 text-[#232222] shadow-2xl`}>
        {item.groups.map((group, index) => (
          <div key={`${group.title}-${index}`} className={`px-4 ${index > 0 ? "border-l border-black/10" : ""}`}>
            <p className="min-h-[48px] font-[family-name:var(--font-lato)] text-[15px] font-bold uppercase leading-6 tracking-wide text-green">
              {group.title}
            </p>
            <ul className="mt-3 space-y-1">
              {group.children.map((child, childIndex) => {
                const active = pathname === child.href;
                return (
                  <li key={`${child.href}-${childIndex}`}>
                    <Link
                      href={child.href}
                      {...linkProps(child)}
                      onClick={onNavigate}
                      className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 font-[family-name:var(--font-lato)] text-[15px] leading-5 transition hover:bg-[rgba(128,178,48,0.12)] ${
                        group.featured || active ? "bg-[rgba(128,178,48,0.12)]" : ""
                      } ${active ? "font-medium text-green" : ""}`}
                    >
                      <span>{child.label}</span>
                      {group.featured || active ? <ArrowRight /> : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="max-h-[75vh] w-72 overflow-y-auto rounded-[24px] border border-black/5 bg-white p-3 text-[#232222] shadow-2xl">
      {item.groups.map((group, index) => (
        <div key={group.title || index} className={index > 0 ? "mt-3 border-t border-green/30 pt-3" : ""}>
          {group.title ? (
            <p className="px-3 pb-1 pt-2 font-[family-name:var(--font-lato)] text-[13px] font-bold uppercase tracking-wide text-green">
              {group.title}
            </p>
          ) : null}
          {group.children.map((child, childIndex) => (
            <Link
              key={`${child.href}-${childIndex}`}
              href={child.href}
              {...linkProps(child)}
              className={`block rounded-xl px-3 py-2.5 font-[family-name:var(--font-lato)] text-[15px] leading-5 hover:bg-[rgba(128,178,48,0.12)] ${
                pathname === child.href ? "font-medium text-green" : ""
              }`}
              onClick={onNavigate}
            >
              {child.label}
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}

function matches(pathname, href) {
  if (!href || href === "#" || /^(https?:|mailto:|tel:|#)/i.test(href)) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

// Which top-level item to highlight. Uses the original rules when the menu keeps its usual labels,
// otherwise the item whose own link or sub-links match the current page.
function activeItem(pathname, items) {
  const label = activeLabel(pathname);
  const byLabel = items.find((item) => item.label === label);
  if (byLabel) return byLabel.key;
  const links = (item) => [item.href, ...(item.groups || []).flatMap((group) => group.children.map((child) => child.href))];
  const exact = items.find((item) => links(item).some((href) => href === pathname));
  if (exact) return exact.key;
  return items.find((item) => links(item).some((href) => matches(pathname, href)))?.key || "";
}

function activeLabel(pathname) {
  if (pathname === "/") return "Home";
  if (pathname.startsWith("/blog")) return "Blogs";
  if (pathname.startsWith("/contact")) return "Contact";
  if (pathname.startsWith("/programs") || pathname.startsWith("/causes")) return "Our Causes";
  if (pathname.startsWith("/donate") || pathname.startsWith("/get-involved")) return "Help";
  if (pathname.startsWith("/about")) return "About Us";
  return "";
}

function MenuIcon({ open }) {
  return (
    <span className="relative block h-3.5 w-5" aria-hidden>
      <span className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
      <span className={`absolute left-0 top-1.5 h-0.5 w-5 rounded-full bg-current transition duration-300 ${open ? "opacity-0" : "opacity-100"}`} />
      <span className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
    </span>
  );
}

function Chevron({ open }) {
  return (
    <svg viewBox="0 0 20 20" className={`h-3.5 w-3.5 transition ${open ? "rotate-180" : ""}`} aria-hidden>
      <path d="M5 7.5 10 12.5 15 7.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function SiteHeader() {
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const overlay = onHome && !scrolled;
  const menuItems = useMenu(MENU_SLUGS.header);
  const navItems = useMemo(() => toHeaderNav(menuItems), [menuItems]);
  const current = activeItem(pathname, navItems);
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileSection, setMobileSection] = useState(null);
  const rootRef = useRef(null);

  useEffect(() => {
    setOpen(false);
    setOpenMenu(null);
    setMobileSection(null);
  }, [pathname]);

  useEffect(() => {
    if (!onHome) {
      setScrolled(false);
      return undefined;
    }

    function onScroll() {
      const next = window.scrollY > 12;
      setScrolled((current) => (current === next ? current : next));
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onHome]);

  useEffect(() => {
    if (!open && !openMenu) return undefined;

    function onPointerDown(event) {
      if (!rootRef.current?.contains(event.target)) {
        setOpen(false);
        setOpenMenu(null);
      }
    }

    function onKeyDown(event) {
      if (event.key === "Escape") {
        setOpen(false);
        setOpenMenu(null);
      }
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, openMenu]);

  const linkClass = (key) => {
    const active = key === current;
    if (overlay) {
      return `inline-flex items-center justify-center whitespace-nowrap rounded-full px-3 py-2.5 text-center font-[family-name:var(--font-lato)] text-sm leading-none text-white transition hover:bg-white/10 xl:px-4 ${
        active ? "gradient-orange font-medium" : ""
      }`;
    }
    return `inline-flex items-center justify-center whitespace-nowrap rounded-full px-3 py-2.5 text-center font-[family-name:var(--font-lato)] text-sm leading-none transition xl:px-4 ${
      active ? "gradient-orange font-medium text-white" : "text-foreground hover:bg-orange/10"
    }`;
  };

  return (
    <header
      ref={rootRef}
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        overlay ? "" : "border-b border-black/5 bg-white/95 backdrop-blur"
      }`}
    >
      <div className="mx-auto flex h-[80px] max-w-[1400px] items-center justify-between gap-3 px-4 sm:h-24 sm:px-6 lg:px-8">
        <Link href="/" className="relative z-20 shrink-0">
          <Image
            src={overlay ? "/images/logo.png" : "/images/header-logo.png"}
            alt="Navalam Foundation"
            width={265}
            height={109}
            priority
            className={`w-auto object-contain ${overlay ? "!h-16 mix-blend-lighten sm:!h-[84px]" : "!h-16 sm:!h-[84px]"}`}
          />
        </Link>

        <nav className="hidden lg:block" aria-label="Main navigation">
          <ul className={`relative flex items-center gap-0.5 rounded-full px-1.5 py-1 xl:gap-1 xl:px-2 ${overlay ? "glass-nav" : "border border-yellow/80"}`}>
            {navItems.map((item) => {
              const menuOpen = openMenu === item.key;
              return (
                <li
                  key={item.key}
                  className={item.layout === "mega" ? "static" : "relative"}
                  onMouseEnter={() => item.groups && setOpenMenu(item.key)}
                  onMouseLeave={() => item.groups && setOpenMenu(null)}
                >
                  <div className="flex items-center">
                    <Link href={item.href} {...linkProps(item)} className={linkClass(item.key)}>
                      {item.label}
                    </Link>
                    {item.groups ? (
                      <button
                        type="button"
                        className={`-ml-1 inline-flex h-8 w-7 items-center justify-center rounded-full ${
                          overlay && item.key !== current ? "text-white" : item.key === current ? "text-white" : "text-foreground"
                        }`}
                        aria-expanded={menuOpen}
                        aria-label={`${item.label} submenu`}
                        onClick={() => setOpenMenu(menuOpen ? null : item.key)}
                      >
                        <Chevron open={menuOpen} />
                      </button>
                    ) : null}
                  </div>
                  {item.groups && menuOpen ? (
                    <div className={`absolute top-full z-50 pt-3 ${item.align === "right" ? "right-0" : item.layout === "mega" ? "left-1/2 -translate-x-1/2" : "left-0"}`}>
                      <DropdownPanel item={item} pathname={pathname} onNavigate={() => setOpenMenu(null)} />
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center justify-end">
          <Link
            href="/get-involved"
            className={`hidden h-11 items-center justify-center rounded-full px-5 font-[family-name:var(--font-lato)] text-sm leading-none lg:inline-flex ${
              overlay ? "glass-nav text-white" : "border border-yellow text-foreground"
            }`}
          >
            Join Now
          </Link>
          <button
            type="button"
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full lg:hidden ${
              overlay ? "glass-nav text-white" : "border border-yellow text-foreground"
            }`}
            aria-expanded={open}
            aria-controls="site-mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      <div
        id="site-mobile-menu"
        aria-hidden={!open}
        inert={open ? undefined : true}
        className={`overflow-hidden px-4 transition-[max-height,opacity] duration-300 ease-out sm:px-6 lg:hidden ${
          open ? "max-h-[calc(100vh-4.5rem)] overflow-y-auto opacity-100" : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <ul
          className={`mb-4 rounded-2xl p-2 shadow-lg ${
            overlay
              ? "border border-white/40 bg-black/75 text-white backdrop-blur-md"
              : "border border-black/5 bg-white text-foreground"
          }`}
        >
          {navItems.map((item) => {
            const expanded = mobileSection === item.key;
            return (
              <li key={item.key}>
                <div className="flex items-center">
                  <Link
                    href={item.href}
                    {...linkProps(item)}
                    className={`block flex-1 rounded-xl px-3 py-3 font-[family-name:var(--font-lato)] text-sm ${
                      item.key === current ? "gradient-orange font-medium text-white" : ""
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                  {item.groups ? (
                    <button
                      type="button"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full"
                      aria-expanded={expanded}
                      aria-label={`${item.label} submenu`}
                      onClick={() => setMobileSection(expanded ? null : item.key)}
                    >
                      <Chevron open={expanded} />
                    </button>
                  ) : null}
                </div>
                {item.groups && expanded ? (
                  <div className={`mb-2 ml-3 border-l pl-2 ${overlay ? "border-white/30" : "border-black/10"}`}>
                    {item.groups.map((group, index) => (
                      <div key={group.title || index}>
                        {group.title ? (
                          <p className={`px-3 pb-1 pt-3 text-[11px] font-bold uppercase tracking-wide ${overlay ? "text-[#b8e07a]" : "text-green"}`}>
                            {group.title}
                          </p>
                        ) : null}
                        <ul>
                          {group.children.map((child, childIndex) => (
                            <li key={`${child.href}-${childIndex}`}>
                              <Link
                                href={child.href}
                                {...linkProps(child)}
                                className="block rounded-lg px-3 py-2 font-[family-name:var(--font-lato)] text-sm"
                                onClick={() => setOpen(false)}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : null}
              </li>
            );
          })}
          <li>
            <Link
              href="/get-involved"
              className="mt-1 block rounded-full bg-orange/10 px-3 py-3 text-center font-[family-name:var(--font-lato)] text-sm"
              onClick={() => setOpen(false)}
            >
              Join Now
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
