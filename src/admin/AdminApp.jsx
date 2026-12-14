import { useEffect, useRef, useState } from "react";
import { Link, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { api } from "@/lib/api";
import { AccountSettingsPage, PasswordPage, ProfilePage } from "@/admin/AccountAdmin";
import { CausesAdmin } from "@/admin/CausesAdmin";
import { AdminContext, useAdmin } from "@/admin/context";
import { Dashboard } from "@/admin/Dashboard";
import { DonationsAdmin, DonationDetail } from "@/admin/DonationsAdmin";
import { FeedbackProvider } from "@/admin/feedback";
import { LeadsAdmin } from "@/admin/LeadsAdmin";
import { MenusAdmin } from "@/admin/MenusAdmin";
import { AuditAdmin, SettingsAdmin, TeamAdmin } from "@/admin/OfficeAdmin";
import { canAccess } from "@/admin/permissions";
import { PostsAdmin } from "@/admin/PostsAdmin";
import "./admin.css";

const nav = [
  { href: "/admin", label: "Dashboard", end: true, icon: "grid", module: "dashboard" },
  { href: "/admin/posts", label: "Blogs", icon: "note", module: "posts" },
  { href: "/admin/leads", label: "Leads", icon: "inbox", module: "leads" },
  { href: "/admin/causes", label: "Our Causes", icon: "heart", module: "causes" },
  { href: "/admin/donations", label: "Donations", icon: "gift", module: "donations" },
  { href: "/admin/menus", label: "Menus", icon: "menu", module: "menus" },
  { href: "/admin/settings", label: "Settings", icon: "gear", module: "settings" },
  { href: "/admin/team", label: "Team", icon: "people", module: "team" },
  { href: "/admin/audit", label: "Audit", icon: "clock", module: "audit" },
];

function Icon({ name }) {
  const paths = {
    grid: "M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 0h6v6h-6v-6z",
    note: "M6 3h9l5 5v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm8 1.5V9h4.5",
    inbox: "M3 13l2-8h14l2 8v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-6zm0 0h5l1 2h6l1-2h5",
    heart: "M12 20s-7-4.4-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.6-7 9-7 9z",
    gift: "M4 10h16v10H4V10zm8-7c1.5 0 3 1.2 3 2.7C15 8 12 8 12 8s-3 0-3-2.3C9 4.2 10.5 3 12 3zM12 8v12",
    gear: "M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM4 12h2M18 12h2M12 4v2M12 18v2",
    people: "M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16 11a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM3 19c.4-2.4 2.4-4 5-4s4.6 1.6 5 4M14 15c1.8 0 3.4 1 4 2.5",
    clock: "M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z",
    out: "M14 5h5v5M19 5l-8 8M9 5H5v14h14v-4",
    menu: "M4 6h16M4 12h16M4 18h10",
  };
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d={paths[name]} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const loginMarks = [
  { label: "Education", icon: "M5 5h9l5 5v9H5V5zm9 0v5h5M8 14h8M8 17h5", tone: "bg-[#80b230]" },
  { label: "Care", icon: "M12 19s-6-3.6-6-7.4A3.2 3.2 0 0 1 12 9a3.2 3.2 0 0 1 6 2.6C18 15.4 12 19 12 19z", tone: "bg-[#f18405]" },
  { label: "Gifts", icon: "M5 11h14v8H5v-8zm7-6c1.2 0 2.4 1 2.4 2.2 0 1.6-2.4 1.6-2.4 1.6s-2.4 0-2.4-1.6C9.6 6 10.8 5 12 5zM12 11v8", tone: "bg-[#f7b70d]" },
  { label: "Nature", icon: "M12 21V12M12 15c-4 0-6-3-6-6 4 .4 6 3 6 6zm0-2c3-.4 5-3.2 5-6-4 .6-5 3.2-5 6z", tone: "bg-[#5f8f22]" },
];

function MarkIcon({ d }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LoginStage() {
  return (
    <div className="relative mx-auto h-[300px] w-full max-w-[420px]" aria-hidden="true">
      <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2">
        <div className="login-pulse h-full w-full rounded-full bg-[#80b230]/25 blur-2xl" />
      </div>
      <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2">
        <div className="login-spin h-full w-full rounded-full border border-dashed border-white/25" />
      </div>
      <div className="absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#80b230] text-white shadow-[0_18px_40px_rgba(128,178,48,0.35)]">
        <MarkIcon d="M12 21v-8M8.5 21h7M12 13c-3.4 0-6-2.4-6-5.2C9.4 8 12 10.4 12 13zm0 0c3.4 0 6-2.4 6-5.2C14.6 8 12 10.4 12 13zM12 10.5c-2.2-.2-4-1.8-4-3.6 2.4.2 4 1.8 4 3.6z" />
      </div>
      {loginMarks.map((mark, index) => {
        const places = ["left-2 top-6", "right-2 top-10", "left-6 bottom-6", "right-4 bottom-8"];
        const motion = ["login-float", "login-float login-float-late", "login-float login-float-slow", "login-float login-float-late"][index];
        return (
          <div key={mark.label} className={`${motion} absolute ${places[index]} flex items-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-3 py-2 text-white backdrop-blur-sm`}>
            <span className={`${mark.tone} grid h-9 w-9 place-items-center rounded-xl text-white`}>
              <MarkIcon d={mark.icon} />
            </span>
            <span className="text-sm font-medium">{mark.label}</span>
          </div>
        );
      })}
    </div>
  );
}

function LoginPage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function onSubmit(event) {
    event.preventDefault();
    setPending(true);
    setError("");
    const form = new FormData(event.currentTarget);
    try {
      await api("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email: form.get("email"),
          password: form.get("password"),
        }),
      });
      navigate("/admin");
    } catch (err) {
      setError(err.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="admin-app grid min-h-screen bg-[#f6f4ee] lg:grid-cols-[minmax(0,1.08fr)_minmax(320px,0.92fr)]">
      <section className="relative hidden overflow-hidden bg-[#16301c] text-white lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute -left-16 top-24 h-56 w-56 rounded-full bg-[#80b230]/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-10 right-0 h-48 w-48 rounded-full bg-[#f18405]/15 blur-3xl" />
        <img src="/images/logo.webp" alt="Navalam Foundation" className="relative z-10 ml-10 mt-10 h-[100px] w-[min(170px,100%)]" />
        <div className="relative z-10 px-8">
          <LoginStage />
          <p className="mx-auto mt-2 max-w-auto text-center font-[family-name:var(--font-poppins)] text-2xl leading-snug text-white">Care, stories, and gifts in one desk.</p>
        </div>
        <p className="relative text-center z-10 max-w-auto px-12 pb-12 text-sm leading-7 text-white/70">Publish updates, follow every enquiry, keep cause progress current, and see each donation with its receipt.</p>
      </section>
      <section className="admin-enter grid place-items-center px-5 py-10 sm:px-8">
        <form onSubmit={onSubmit} className="w-full max-w-md rounded-[28px] border border-black/5 bg-white p-7 shadow-[0_24px_60px_rgba(20,32,23,0.08)] transition sm:p-8">
          <img src="/images/footer-logo.webp" alt="Navalam Foundation" className="mb-6 h-auto w-[220px] lg:hidden" />
          <div className="mb-6 grid grid-cols-4 gap-2 lg:hidden" aria-hidden="true">
            {loginMarks.map((mark, index) => (
              <div key={mark.label} className={`${index % 2 ? "login-float login-float-late" : "login-float"} grid justify-items-center gap-1 text-center`}>
                <span className={`${mark.tone} grid h-11 w-11 place-items-center rounded-2xl text-white shadow-[0_8px_18px_rgba(20,32,23,0.12)]`}>
                  <MarkIcon d={mark.icon} />
                </span>
                <span className="text-[11px] font-medium text-[#667085]">{mark.label}</span>
              </div>
            ))}
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#80b230]">Admin</p>
          <h1 className="mt-2 font-[family-name:var(--font-poppins)] text-3xl text-[#142017]">Sign in</h1>
          <p className="mt-2 text-sm leading-6 text-[#667085]">Use the local admin account to manage the foundation site.</p>
          <label htmlFor="admin-email" className="mt-6 block text-sm font-medium text-[#232222]">
            Email
            <span className="relative mt-1.5 block">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8a8478]">
                <MarkIcon d="M4 6h16v12H4V6zm0 0 8 6 8-6" />
              </span>
              <input id="admin-email" name="email" type="email" required autoComplete="username" defaultValue="admin@nalvalam.local" className="h-12 w-full rounded-xl border border-[#e4dfd4] bg-[#fffcf7] pl-11 pr-4 outline-none transition focus:border-[#80b230] focus:ring-2 focus:ring-[#80b230]/30" />
            </span>
          </label>
          <div className="mt-4">
            <label htmlFor="admin-password" className="block text-sm font-medium text-[#232222]">Password</label>
            <div className="relative mt-1.5">
              <input id="admin-password" name="password" type={showPassword ? "text" : "password"} required autoComplete="current-password" defaultValue="Navalam@2026" className="h-12 w-full rounded-xl border border-[#e4dfd4] bg-[#fffcf7] px-4 pr-12 outline-none transition focus:border-[#80b230] focus:ring-2 focus:ring-[#80b230]/30" />
              <button
                type="button"
                className="absolute right-1.5 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-[#667085] transition hover:bg-[#f6f4ee] hover:text-[#142017]"
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((current) => !current)}
              >
                <MarkIcon d={showPassword ? "M4 4l16 16M9.5 9.7A8 8 0 0 0 4 12s3 6 8 6a8 8 0 0 0 3.2-.7M14.5 14.3A3 3 0 0 1 9.7 9.5M12 6c5 0 8 6 8 6a14 14 0 0 1-2.2 3.1" : "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"} />
              </button>
            </div>
          </div>
          {error ? <p className="mt-3 text-sm text-[#c2410c]">{error}</p> : null}
          <button type="submit" disabled={pending} className="mt-6 h-12 w-full rounded-full bg-[#142017] font-medium text-white transition hover:bg-[#243528] disabled:opacity-60">
            {pending ? (
              <span className="inline-flex items-center justify-center gap-2">
                <span className="admin-spinner h-4 w-4 border-2 border-white/30 border-t-white" aria-hidden="true" />
                Signing in…
              </span>
            ) : "Sign in"}
          </button>
        </form>
      </section>
    </main>
  );
}

function sectionTitle(pathname) {
  if (pathname.startsWith("/admin/posts")) return "Blogs";
  if (pathname.startsWith("/admin/leads")) return "Leads";
  if (pathname.startsWith("/admin/causes")) return "Our Causes";
  if (pathname.startsWith("/admin/donations")) return "Donations";
  if (pathname.startsWith("/admin/menus")) return "Menus";
  if (pathname.startsWith("/admin/settings")) return "Settings";
  if (pathname.startsWith("/admin/team")) return "Team";
  if (pathname.startsWith("/admin/audit")) return "Audit";
  if (pathname.startsWith("/admin/profile")) return "My profile";
  if (pathname.startsWith("/admin/account")) return "Account settings";
  if (pathname.startsWith("/admin/password")) return "Change password";
  return "Dashboard";
}

function Sidebar({ open, onNavigate, user, collapsed, onToggle }) {
  const { pathname } = useLocation();
  const items = nav.filter((item) => canAccess(user, item.module));
  return (
    <aside className={`${open ? "translate-x-0" : "-translate-x-full"} admin-sidebar fixed inset-y-0 left-0 z-[80] flex w-[272px] min-w-0 flex-col overflow-hidden bg-[#16301c] text-white shadow-2xl transition-transform duration-300 lg:z-30 lg:w-auto lg:translate-x-0 lg:shadow-none`}>
      <div className={`shrink-0 overflow-hidden px-4 pb-4 pt-5 ${collapsed ? "lg:px-3" : ""}`}>
        <Link to="/admin" onClick={onNavigate} className="block overflow-hidden rounded-xl" title="Navalam Foundation">
          <img src="/images/logo.webp" alt="Navalam Foundation" className={`h-14 w-auto max-w-none ${collapsed ? "lg:h-11" : "h-16"}`} />
        </Link>
      </div>
      <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto px-3">
        {items.map((item) => {
          const active = item.end ? pathname === item.href : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              to={item.href}
              onClick={onNavigate}
              title={item.label}
              className={`admin-nav-link flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition ${collapsed ? "lg:justify-center lg:px-0" : ""} ${active ? "is-active" : ""}`}
            >
              <Icon name={item.icon} />
              <span className={collapsed ? "lg:sr-only" : ""}>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className={`admin-sidebar-foot shrink-0 bg-[#16301c] px-3 pb-3 pt-2 ${collapsed ? "lg:px-2" : ""}`}>
        <button type="button" className={`mb-1 hidden h-10 w-full items-center rounded-2xl text-sm text-white/70 transition hover:bg-white/10 hover:text-white lg:flex ${collapsed ? "justify-center px-0" : "px-4"}`} onClick={onToggle} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}>
          <span aria-hidden="true">{collapsed ? "»" : "«"}</span>
          <span className={collapsed ? "sr-only" : "ml-2"}>{collapsed ? "Expand" : "Collapse"}</span>
        </button>
        <Link to="/" title="View website" className={`flex h-11 w-full items-center gap-3 rounded-2xl text-sm text-white/70 transition hover:bg-white/10 hover:text-white ${collapsed ? "justify-center px-0" : "px-4"}`}>
          <Icon name="out" />
          <span className={collapsed ? "lg:sr-only" : ""}>View website</span>
        </Link>
      </div>
    </aside>
  );
}

function ProfileMenu({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const hoverOpened = useRef(false);
  const finePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const initials = user.name.split(" ").map((part) => part[0]).slice(0, 2).join("");
  const roleLabel = user.role === "super_admin" ? "Super Admin" : "Content manager";

  useEffect(() => {
    function onPointer(event) {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    }
    function onKey(event) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const items = [
    ["/admin/profile", "My Profile"],
    ["/admin/account", "Account Settings"],
    ["/admin/password", "Change Password"],
  ];

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={() => { if (finePointer()) { hoverOpened.current = true; setOpen(true); } }}
      onMouseLeave={() => { if (finePointer()) { hoverOpened.current = false; setOpen(false); } }}
    >
      <button
        type="button"
        className="flex items-center gap-2 rounded-full border border-[#e4dfd4] bg-white py-1 pl-1 pr-3 text-sm transition hover:border-[#142017]"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => { if (hoverOpened.current) return; setOpen((value) => !value); }}
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-[#80b230] text-xs font-semibold text-white">{initials}</span>
        <span className="hidden text-left sm:block">
          <span className="block leading-4 text-[#142017]">{user.name}</span>
          <span className="block text-[11px] text-[#8a8478]">{roleLabel}</span>
        </span>
      </button>
      {open ? (
        <div className="absolute right-0 top-full z-30 pt-2">
          <div role="menu" className="admin-menu w-56 rounded-2xl border border-black/5 bg-white p-2 shadow-[0_18px_40px_rgba(20,32,23,0.12)]">
            {items.map(([href, label]) => (
              <Link key={href} to={href} role="menuitem" className="block rounded-xl px-3 py-2 text-sm text-[#232222] transition hover:bg-[#f6f4ee]" onClick={() => setOpen(false)}>{label}</Link>
            ))}
            <button type="button" role="menuitem" className="block w-full rounded-xl px-3 py-2 text-left text-sm text-[#b42318] transition hover:bg-[#fff6f4]" onClick={onLogout}>Logout</button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function RoleGate({ module, children }) {
  const { user } = useAdmin();
  if (canAccess(user, module)) return children;
  return (
    <div className="rounded-3xl border border-black/5 bg-white p-8 shadow-[0_12px_40px_rgba(20,32,23,0.05)]">
      <h2 className="font-[family-name:var(--font-poppins)] text-2xl text-[#142017]">This menu is not in your access</h2>
      <p className="mt-2 max-w-lg text-sm leading-6 text-[#667085]">Ask a super admin to include it when they set your menu access.</p>
    </div>
  );
}

function AdminLoader({ error, onRetry }) {
  return (
    <main className="admin-app grid min-h-screen place-items-center bg-[#f6f4ee] px-5">
      {error ? (
        <div className="admin-enter w-full max-w-md rounded-[28px] border border-black/5 bg-white p-7 text-center shadow-[0_24px_60px_rgba(20,32,23,0.08)]">
          <p className="font-[family-name:var(--font-poppins)] text-xl text-[#142017]">We could not open the admin</p>
          <p className="mt-2 text-sm leading-6 text-[#667085]">{error}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <button type="button" onClick={onRetry} className="h-11 rounded-full bg-[#142017] px-5 text-sm font-medium text-white transition hover:bg-[#243528]">Try again</button>
            <Link to="/admin/login" className="inline-flex h-11 items-center rounded-full border border-[#e4dfd4] px-5 text-sm text-[#142017] transition hover:border-[#142017]">Go to sign in</Link>
          </div>
        </div>
      ) : (
        <div role="status" aria-live="polite" className="admin-enter flex flex-col items-center gap-4">
          <span className="admin-spinner h-12 w-12 border-[3px]" aria-hidden="true" />
          <p className="font-[family-name:var(--font-poppins)] text-sm text-[#667085]">Opening your dashboard…</p>
        </div>
      )}
    </main>
  );
}

function Shell({ children }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem("nvf_sidebar") === "collapsed");
  const [user, setUser] = useState(null);
  const [authError, setAuthError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setAuthError("");
    api("/api/auth/me")
      .then((data) => {
        if (!active) return;
        if (data?.user) setUser(data.user);
        else navigate("/admin/login", { replace: true });
      })
      .catch((error) => {
        if (!active) return;
        // 401 means "not signed in": go to the sign-in page. Anything else is a connection problem: say so.
        if (error.status === 401 || error.status === 403) navigate("/admin/login", { replace: true });
        else setAuthError(error.message);
      });
    return () => {
      active = false;
    };
  }, [navigate, attempt]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKey(event) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function toggleCollapsed() {
    setCollapsed((value) => {
      localStorage.setItem("nvf_sidebar", value ? "expanded" : "collapsed");
      return !value;
    });
  }

  if (!user) {
    return <AdminLoader error={authError} onRetry={() => setAttempt((value) => value + 1)} />;
  }

  return (
    <AdminContext.Provider value={{ user, setUser }}>
      <div className={`admin-app admin-shell bg-[#f6f4ee] text-[#1c2430] ${collapsed ? "is-collapsed" : ""}`}>
        <Sidebar open={open} user={user} collapsed={collapsed} onToggle={toggleCollapsed} onNavigate={() => setOpen(false)} />
        {open ? <button type="button" aria-label="Close menu" className="fixed inset-0 z-[70] bg-[#142017]/40 lg:hidden" onClick={() => setOpen(false)} /> : null}
        <div className="min-w-0">
          <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-black/5 bg-[#f6f4ee]/90 px-4 backdrop-blur sm:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button type="button" className="shrink-0 rounded-full border border-[#e4dfd4] bg-white px-3 py-2 text-sm transition hover:border-[#142017] lg:hidden" onClick={() => setOpen(true)}>
                Menu
              </button>
              <p className="truncate font-[family-name:var(--font-poppins)] text-sm text-[#142017]">{sectionTitle(pathname)}</p>
            </div>
            <ProfileMenu
              user={user}
              onLogout={async () => {
                await api("/api/auth/logout", { method: "POST" }).catch(() => {});
                navigate("/admin/login");
              }}
            />
          </header>
          <div key={pathname} className="admin-enter px-4 py-6 sm:px-8 sm:py-8">{children}</div>
        </div>
      </div>
    </AdminContext.Provider>
  );
}

export default function AdminApp() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = "Admin | Navalam Foundation";
  }, [pathname]);

  return (
    <FeedbackProvider>
      <Routes>
        <Route path="/admin/login" element={<LoginPage />} />
        <Route path="/admin" element={<Shell><Dashboard /></Shell>} />
        <Route path="/admin/posts/:id?" element={<Shell><PostsAdmin /></Shell>} />
        <Route path="/admin/leads/:id?" element={<Shell><LeadsAdmin /></Shell>} />
        <Route path="/admin/causes/:id?" element={<Shell><CausesAdmin /></Shell>} />
        <Route path="/admin/donations" element={<Shell><DonationsAdmin /></Shell>} />
        <Route path="/admin/donations/:id" element={<Shell><DonationDetail /></Shell>} />
        <Route path="/admin/menus" element={<Shell><RoleGate module="menus"><MenusAdmin /></RoleGate></Shell>} />
        <Route path="/admin/settings" element={<Shell><RoleGate module="settings"><SettingsAdmin /></RoleGate></Shell>} />
        <Route path="/admin/team/:id?" element={<Shell><RoleGate module="team"><TeamAdmin /></RoleGate></Shell>} />
        <Route path="/admin/audit" element={<Shell><RoleGate module="audit"><AuditAdmin /></RoleGate></Shell>} />
        <Route path="/admin/profile" element={<Shell><ProfilePage /></Shell>} />
        <Route path="/admin/account" element={<Shell><AccountSettingsPage /></Shell>} />
        <Route path="/admin/password" element={<Shell><PasswordPage /></Shell>} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </FeedbackProvider>
  );
}
