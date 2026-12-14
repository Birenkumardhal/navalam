import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api, formatDate } from "@/lib/api";
import { useAdmin } from "@/admin/context";
import { useConfirm, useToast } from "@/admin/feedback";
import { DEFAULT_ACCESS, FALLBACK_MODULES, OUTDATED_SERVER } from "@/admin/permissions";
import { EditButton, ErrorNote, LoadingBlock, Modal, ModalForm, Pager, Panel, SaveButton, fieldClass, tableHead, tdClass, thClass, usePagedList } from "@/admin/ui";

function AccessPicker({ modules, role, access, onRole, onToggle, name }) {
  const full = role === "super_admin";
  return (
    <fieldset className="rounded-2xl border border-[#e7e1d4] bg-[#fbfaf6] p-4">
      <legend className="px-1 text-sm font-medium text-[#142017]">Menu access</legend>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        <label className={`flex cursor-pointer gap-3 rounded-2xl bg-white p-3 ring-1 ${full ? "ring-[#80b230]" : "ring-black/5"}`}>
          <input type="radio" name={name} className="mt-1" checked={full} onChange={() => onRole("super_admin")} />
          <span>
            <span className="block text-sm font-medium text-[#142017]">Super admin</span>
            <span className="mt-0.5 block text-xs leading-5 text-[#667085]">Every sidebar menu, including settings, team, and audit.</span>
          </span>
        </label>
        <label className={`flex cursor-pointer gap-3 rounded-2xl bg-white p-3 ring-1 ${full ? "ring-black/5" : "ring-[#80b230]"}`}>
          <input type="radio" name={name} className="mt-1" checked={!full} onChange={() => onRole("content_manager")} />
          <span>
            <span className="block text-sm font-medium text-[#142017]">Selected menus</span>
            <span className="mt-0.5 block text-xs leading-5 text-[#667085]">Open only the modules you tick below.</span>
          </span>
        </label>
      </div>
      <div className={`mt-3 grid gap-2 sm:grid-cols-2 ${full ? "pointer-events-none opacity-50" : ""}`}>
        {modules.map((item) => (
          <label key={item.key} className="flex cursor-pointer gap-3 rounded-xl bg-white p-3 ring-1 ring-black/5">
            <input type="checkbox" className="mt-1" checked={full || access.includes(item.key)} onChange={() => onToggle(item.key)} />
            <span>
              <span className="block text-sm font-medium text-[#142017]">{item.label}</span>
              <span className="mt-0.5 block text-xs leading-5 text-[#667085]">{item.description}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

async function uploadFile(file) {
  const body = new FormData();
  body.append("file", file);
  return api("/api/admin/uploads", { method: "POST", body, timeout: 180000 });
}

function SettingsCard({ eyebrow, tone = "#80b230", title, note, children, wide }) {
  return (
    <section className={`rounded-3xl border border-black/5 bg-white p-5 shadow-[0_12px_40px_rgba(20,32,23,0.05)] sm:p-7 ${wide ? "xl:col-span-2" : ""}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: tone }}>{eyebrow}</p>
      <h2 className="mt-1 font-[family-name:var(--font-poppins)] text-xl text-[#142017]">{title}</h2>
      {note ? <p className="mt-1 text-sm leading-6 text-[#667085]">{note}</p> : null}
      <div className="mt-5">{children}</div>
    </section>
  );
}

function HeroSlidesEditor({ slides, onChange }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function add(event) {
    const files = [...(event.target.files || [])];
    event.target.value = "";
    if (!files.length) return;
    setPending(true);
    setError("");
    try {
      const added = [];
      for (const file of files) {
        const data = await uploadFile(file);
        added.push({ type: data.type === "video" ? "video" : "image", src: data.url, poster: "", alt: "" });
      }
      onChange([...slides, ...added].slice(0, 10));
    } catch (err) {
      setError(err.message);
    } finally {
      setPending(false);
    }
  }

  function update(index, patch) {
    onChange(slides.map((slide, i) => (i === index ? { ...slide, ...patch } : slide)));
  }

  function move(index, step) {
    const next = [...slides];
    const target = index + step;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  }

  return (
    <div>
      {slides.length === 0 ? (
        <p className="rounded-2xl bg-[#fbfaf6] px-4 py-3 text-sm text-[#667085]">
          No slides added yet. The home page shows the built-in photos until you add your own.
        </p>
      ) : (
        <ul className="grid gap-3 md:grid-cols-2">
          {slides.map((slide, index) => (
            <li key={`${slide.src}-${index}`} className="rounded-2xl border border-[#e7e1d4] bg-[#fbfaf6] p-3">
              <div className="relative h-36 overflow-hidden rounded-xl bg-black/80">
                {slide.type === "video" ? (
                  <video src={slide.src} poster={slide.poster || undefined} className="h-full w-full object-cover" muted playsInline controls />
                ) : (
                  <img src={slide.src} alt="" className="h-full w-full object-cover" />
                )}
                <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-xs font-medium text-[#142017]">
                  {index + 1} · {slide.type === "video" ? "Video" : "Image"}
                </span>
              </div>
              <label className="mt-3 block text-xs font-medium text-[#142017]">
                Description (for screen readers)
                <input value={slide.alt} onChange={(event) => update(index, { alt: event.target.value })} placeholder="Volunteers sharing meals with families" className={fieldClass} />
              </label>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" onClick={() => move(index, -1)} disabled={index === 0} className="rounded-full border border-[#e4dfd4] bg-white px-3 py-1.5 text-xs disabled:opacity-40">Move up</button>
                <button type="button" onClick={() => move(index, 1)} disabled={index === slides.length - 1} className="rounded-full border border-[#e4dfd4] bg-white px-3 py-1.5 text-xs disabled:opacity-40">Move down</button>
                <button type="button" onClick={() => onChange(slides.filter((_, i) => i !== index))} className="ml-auto rounded-full border border-[#f2c9b0] bg-white px-3 py-1.5 text-xs text-[#c2410c]">Remove</button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <label className="mt-4 flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-[#d7d1c5] bg-[#fffcf7] px-4 py-6 text-center text-sm text-[#667085] transition hover:border-[#80b230]">
        <span className="font-medium text-[#142017]">{pending ? "Uploading…" : "Add images or videos"}</span>
        <span className="mt-1 text-xs">Images: JPG, PNG, WebP up to 5 MB. Videos: MP4 or WebM up to 60 MB. Up to 10 slides.</span>
        <input type="file" accept="image/*,video/mp4,video/webm" multiple onChange={add} className="sr-only" disabled={pending} />
      </label>
      {error ? <p className="mt-2 text-sm text-[#c2410c]">{error}</p> : null}
    </div>
  );
}

export function SettingsAdmin() {
  const toast = useToast();
  const [form, setForm] = useState(null);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [qrPending, setQrPending] = useState(false);

  useEffect(() => {
    api("/api/admin/settings").then((data) => setForm({ ...data.settings, heroSlides: data.settings.heroSlides || [] })).catch((err) => setError(err.message));
  }, []);

  async function onSubmit(event) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const data = await api("/api/admin/settings", { method: "PUT", body: JSON.stringify(form) });
      setForm({ ...data.settings, heroSlides: data.settings.heroSlides || [] });
      toast.success("Settings saved successfully!");
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setPending(false);
    }
  }

  async function uploadQr(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setQrPending(true);
    try {
      const data = await uploadFile(file);
      setForm((current) => ({ ...current, upiQr: data.url }));
    } catch (err) {
      toast.error(err.message);
    } finally {
      setQrPending(false);
    }
  }

  if (!form) return error ? <ErrorNote>{error}</ErrorNote> : <LoadingBlock />;

  function field(key, label, type = "text", placeholder = "") {
    return (
      <label key={key} className="block text-sm font-medium text-[#142017]">
        {label}
        <input type={type} value={form[key] || ""} placeholder={placeholder} onChange={(event) => setForm({ ...form, [key]: event.target.value })} className={fieldClass} />
      </label>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 xl:grid-cols-2">
      <SettingsCard eyebrow="Home page" title="Hero slider" note="Images and videos shown at the top of the home page, in this order. Videos play muted and loop." wide>
        <HeroSlidesEditor slides={form.heroSlides} onChange={(heroSlides) => setForm({ ...form, heroSlides })} />
      </SettingsCard>
      <SettingsCard eyebrow="Organisation" title="Legal and compliance" note="Shown on donation pages and in the footer. Leave a field empty to hide it.">
        <div className="space-y-4">
          {field("legalName", "Registered legal name")}
          {field("registrationNumber", "Registration number")}
          {field("pan", "PAN")}
          {field("taxExemption", "80G / tax exemption details", "text", "e.g. Donations are eligible for 50% deduction under Section 80G (Reg. No. …)")}
          {field("paymentGateway", "Payment gateway name")}
        </div>
      </SettingsCard>
      <SettingsCard eyebrow="Contact" title="Reach the foundation">
        <div className="space-y-4">
          {field("contactEmail", "Official contact email", "email")}
          {field("phone", "Phone")}
          {field("address", "Full postal address")}
          {field("city", "City and state", "text", "e.g. Chennai, Tamil Nadu")}
        </div>
      </SettingsCard>
      <SettingsCard eyebrow="Social" tone="#f18405" title="Public profiles" note="Full links, starting with https://. Empty profiles are hidden from the footer.">
        <div className="grid gap-4 sm:grid-cols-2">
          {field("facebook", "Facebook", "url")}
          {field("instagram", "Instagram", "url")}
          {field("twitter", "Twitter / X", "url")}
          {field("linkedin", "LinkedIn", "url")}
          {field("youtube", "YouTube", "url")}
          {field("pinterest", "Pinterest", "url")}
        </div>
      </SettingsCard>
      <SettingsCard eyebrow="Bank transfer" tone="#f18405" title="Verified bank details" note="Shown on the Bank Transfer Details page. Check every value against the bank account before saving.">
        <div className="grid gap-4 sm:grid-cols-2">
          {field("bankAccountName", "Account name (exactly as on the account)")}
          {field("bankAccountNumber", "Account number")}
          {field("bankIfsc", "IFSC code")}
          {field("bankName", "Bank name")}
          {field("bankBranch", "Branch")}
          {field("upiId", "UPI ID")}
        </div>
        <div className="mt-4 text-sm font-medium text-[#142017]">
          UPI QR code
          <div className="mt-2 flex flex-wrap items-center gap-3">
            {form.upiQr ? <img src={form.upiQr} alt="" className="h-24 w-24 rounded-xl border border-[#e4dfd4] object-contain" /> : null}
            <label className="cursor-pointer rounded-full border border-[#e4dfd4] bg-white px-4 py-2 text-sm">
              {qrPending ? "Uploading…" : form.upiQr ? "Replace QR image" : "Upload QR image"}
              <input type="file" accept="image/*" onChange={uploadQr} className="sr-only" />
            </label>
            {form.upiQr ? (
              <button type="button" onClick={() => setForm({ ...form, upiQr: "" })} className="text-sm text-[#c2410c]">Remove</button>
            ) : null}
          </div>
        </div>
      </SettingsCard>
      <div className="flex flex-wrap items-center justify-between gap-3 xl:col-span-2">
        <div><ErrorNote>{error}</ErrorNote></div>
        <SaveButton pending={pending}>Save settings</SaveButton>
      </div>
    </form>
  );
}

const blankTeammate = () => ({ name: "", email: "", password: "", role: "content_manager", access: [...DEFAULT_ACCESS] });

export function TeamAdmin() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user: current } = useAdmin();
  const toast = useToast();
  const confirm = useConfirm();
  const { data: usersData, reload: load, error: listError, pager: usersPager } = usePagedList("/api/admin/users");
  const users = usersData?.users ?? [];
  const [modules, setModules] = useState([]);
  const [draft, setDraft] = useState(blankTeammate);
  const [editor, setEditor] = useState(null);
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");
  const [pending, setPending] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api("/api/admin/permissions")
      .then((data) => setModules(data.modules))
      .catch((err) => {
        // Older servers have no /permissions endpoint: still show the module checkboxes.
        setModules(FALLBACK_MODULES);
        setError(err.status === 404 ? OUTDATED_SERVER : err.message);
      });
  }, []);

  useEffect(() => {
    if (!id) {
      setEditor(null);
      return;
    }
    let cancelled = false;
    api(`/api/admin/users/${id}`)
      .then(({ user: person }) => {
        if (cancelled) return;
        setEditor({
          id: person.id,
          name: person.name,
          email: person.email,
          password: "",
          role: person.role,
          access: person.role === "super_admin" ? [...DEFAULT_ACCESS] : [...(person.access || DEFAULT_ACCESS)],
        });
        setFormError("");
      })
      .catch((err) => !cancelled && setFormError(err.message));
    return () => {
      cancelled = true;
    };
  }, [id]);

  function toggle(list, key, update) {
    update((current) => {
      const access = current.access.includes(key) ? current.access.filter((item) => item !== key) : [...current.access, key];
      return { ...current, access };
    });
  }

  async function onCreate(event) {
    event.preventDefault();
    if (draft.role !== "super_admin" && draft.access.length === 0) {
      setError("Choose at least one menu.");
      return;
    }
    setPending(true);
    setError("");
    try {
      await api("/api/admin/users", { method: "POST", body: JSON.stringify(draft) });
      setDraft(blankTeammate());
      load();
      toast.success("Teammate added successfully!");
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setPending(false);
    }
  }

  async function onSave(event) {
    event.preventDefault();
    if (editor.role !== "super_admin" && editor.access.length === 0) {
      setFormError("Choose at least one menu.");
      return;
    }
    setSaving(true);
    setFormError("");
    try {
      await api(`/api/admin/users/${editor.id}`, { method: "PATCH", body: JSON.stringify(editor) });
      toast.success("Teammate updated successfully!");
      load();
      navigate("/admin/team");
    } catch (err) {
      setFormError(err.message);
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function remove(person) {
    if (!await confirm(`Remove ${person.name}? They will no longer be able to sign in.`)) return;
    try {
      await api(`/api/admin/users/${person.id}`, { method: "DELETE" });
      load();
      toast.success("Data deleted successfully!");
    } catch (err) {
      toast.error(err.message);
    }
  }

  function menusFor(person) {
    if (person.role === "super_admin") return "Full access";
    const names = (person.access || []).map((key) => modules.find((item) => item.key === key)?.label || key);
    return names.join(", ") || "Selected menus";
  }

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <section className="rounded-3xl border border-black/5 bg-white p-5 shadow-[0_12px_40px_rgba(20,32,23,0.05)] sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#80b230]">Directory</p>
        <h2 className="mt-1 font-[family-name:var(--font-poppins)] text-xl text-[#142017]">Add a teammate</h2>
        <form onSubmit={onCreate} className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium">Name<input required value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} className={fieldClass} /></label>
            <label className="block text-sm font-medium">Email<input required type="email" value={draft.email} onChange={(event) => setDraft({ ...draft, email: event.target.value })} className={fieldClass} /></label>
          </div>
          <label className="block text-sm font-medium">Password<input required type="password" minLength={8} value={draft.password} autoComplete="new-password" onChange={(event) => setDraft({ ...draft, password: event.target.value })} className={fieldClass} /></label>
          <AccessPicker name="create-access" modules={modules} role={draft.role} access={draft.access} onRole={(role) => setDraft({ ...draft, role })} onToggle={(key) => toggle(draft.access, key, setDraft)} />
          <ErrorNote>{error}</ErrorNote>
          <SaveButton pending={pending}>Add teammate</SaveButton>
        </form>
      </section>
      <section className="overflow-hidden rounded-3xl border border-black/5 bg-white shadow-[0_12px_40px_rgba(20,32,23,0.05)]">
        <div className="border-b border-black/5 px-5 py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#f18405]">People</p>
          <h2 className="mt-1 font-[family-name:var(--font-poppins)] text-xl text-[#142017]">Who can sign in</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="admin-table w-full text-sm">
            <thead className={tableHead}><tr><th className={thClass}>Name</th><th className={thClass}>Access</th><th className={thClass}>Actions</th></tr></thead>
            <tbody>
              {users.map((person) => (
                <tr key={person.id} className="border-t border-black/5">
                  <td className={tdClass} data-label="Name">
                    <span className="block font-medium text-[#142017]">{person.name}</span>
                    <span className="break-all text-xs text-[#8a8478]">{person.email}</span>
                  </td>
                  <td className={`${tdClass} whitespace-normal`} data-label="Access">{menusFor(person)}</td>
                  <td className={`${tdClass} whitespace-nowrap`} data-label="Actions">
                    <EditButton onClick={() => navigate(`/admin/team/${person.id}`)} />
                    {current.role === "super_admin" && person.id !== current.id ? (
                      <button type="button" className="rounded-full px-3 py-1.5 text-xs font-medium text-[#b42318] hover:bg-[#fee4e2]" onClick={() => remove(person)}>Delete</button>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pager {...usersPager} />
        <ErrorNote>{listError}</ErrorNote>
      </section>
      {editor ? (
        <Modal title="Edit teammate" onClose={() => navigate("/admin/team")}>
          <ModalForm
            onSubmit={onSave}
            footer={(
              <>
                <button type="button" onClick={() => navigate("/admin/team")} className="h-11 rounded-full border border-[#e4dfd4] px-5 text-sm transition hover:border-[#142017]">Cancel</button>
                <SaveButton pending={saving}>Save teammate</SaveButton>
              </>
            )}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium">Name<input required value={editor.name} onChange={(event) => setEditor({ ...editor, name: event.target.value })} className={fieldClass} /></label>
              <label className="block text-sm font-medium">Email<input required type="email" value={editor.email} onChange={(event) => setEditor({ ...editor, email: event.target.value })} className={fieldClass} /></label>
            </div>
            <label className="block text-sm font-medium">New password<input type="password" value={editor.password} autoComplete="new-password" placeholder="Leave blank to keep the current password" onChange={(event) => setEditor({ ...editor, password: event.target.value })} className={fieldClass} /></label>
            <AccessPicker name="edit-access" modules={modules} role={editor.role} access={editor.access} onRole={(role) => setEditor({ ...editor, role })} onToggle={(key) => toggle(editor.access, key, setEditor)} />
            <ErrorNote>{formError}</ErrorNote>
          </ModalForm>
        </Modal>
      ) : null}
    </div>
  );
}

export function AuditAdmin() {
  const { data, error, pager } = usePagedList("/api/admin/audit", {}, 20);
  const logs = data?.logs;

  if (error) return <ErrorNote>{error}</ErrorNote>;
  if (!logs) return <LoadingBlock />;

  return (
    <Panel>
      <div className="overflow-x-auto">
        <table className="admin-table min-w-[720px] w-full text-sm">
          <thead className={tableHead}>
            <tr><th className={thClass}>When</th><th className={thClass}>Who</th><th className={thClass}>Action</th><th className={thClass}>Detail</th></tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id} className="border-t border-black/5">
                <td className={tdClass} data-label="When">{formatDate(log.createdAt)}</td>
                <td className={tdClass} data-label="Who">{log.actorEmail}</td>
                <td className={`${tdClass} capitalize`} data-label="Action">{log.action} {log.entity}</td>
                <td className={tdClass} data-label="Detail">{log.summary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pager {...pager} />
    </Panel>
  );
}
