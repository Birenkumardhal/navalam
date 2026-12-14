import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { api, downloadFile, formatDate } from "@/lib/api";
import { useAdmin } from "@/admin/context";
import { useConfirm, useToast } from "@/admin/feedback";
import { EditButton, EmptyState, ErrorNote, FilterPills, LoadingBlock, Modal, ModalForm, PageTitle, Pager, Panel, PrimaryButton, SaveButton, SearchField, StatusPill, fieldClass, tableHead, tdClass, thClass, usePagedList } from "@/admin/ui";

const emptyLead = () => ({ name: "", email: "", phone: "", source: "admin", subject: "", message: "", status: "new", assignee: "", notes: "" });

export function LeadsAdmin() {
  const { user } = useAdmin();
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const toast = useToast();
  const confirm = useConfirm();
  const isNew = location.pathname.endsWith("/new");
  const superAdmin = user.role === "super_admin";
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [source, setSource] = useState("all");
  const { data, loading, error, reload, pager } = usePagedList("/api/admin/leads", { q: query.trim(), status, source });
  const leads = data?.leads ?? [];
  const [editor, setEditor] = useState(null);
  const [formError, setFormError] = useState("");
  const [pending, setPending] = useState(false);
  const [exporting, setExporting] = useState(false);
  const opened = useRef("");

  useEffect(() => {
    const key = isNew ? "new" : (id || "");
    if (opened.current === key) return;
    if (isNew) {
      opened.current = "new";
      setEditor(emptyLead());
      setFormError("");
      return;
    }
    if (!id) {
      opened.current = "";
      setEditor(null);
      return;
    }
    opened.current = id;
    api(`/api/admin/leads/${id}`)
      .then((data) => setEditor({ ...emptyLead(), ...data.lead }))
      .catch((err) => setFormError(err.message));
  }, [id, isNew]);

  const sources = ["all", ...(data?.sources ?? [])];

  function closeEditor() {
    opened.current = "";
    setEditor(null);
    if (location.pathname !== "/admin/leads") navigate("/admin/leads");
  }

  function set(key, value) {
    setEditor((current) => ({ ...current, [key]: value }));
  }

  async function remove(leadId) {
    if (!await confirm("Delete this lead? This cannot be undone.")) return;
    try {
      await api(`/api/admin/leads/${leadId}`, { method: "DELETE" });
      reload();
      toast.success("Data deleted successfully!");
      if (editor?.id === leadId) closeEditor();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function onSubmit(event) {
    event.preventDefault();
    if (!editor.name.trim() && !editor.email.trim() && !editor.phone.trim()) {
      setFormError("Add a name, email, or phone number.");
      return;
    }
    setPending(true);
    setFormError("");
    try {
      const editing = Boolean(editor.id);
      await api(editing ? `/api/admin/leads/${editor.id}` : "/api/admin/leads", {
        method: editing ? "PATCH" : "POST",
        body: JSON.stringify(editor),
      });
      reload();
      toast.success(editing ? "Lead updated successfully!" : "Lead added successfully!");
      closeEditor();
    } catch (err) {
      setFormError(err.message);
      toast.error(err.message);
    } finally {
      setPending(false);
    }
  }

  const details = editor?.details && typeof editor.details === "object" ? editor.details : {};

  return (
    <div>
      <PageTitle action={(
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={exporting}
            onClick={async () => {
              setExporting(true);
              try {
                await downloadFile("/api/admin/leads/export", "leads.csv");
              } catch (err) {
                toast.error(err.message);
              } finally {
                setExporting(false);
              }
            }}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-[#e4dfd4] bg-white px-5 text-sm disabled:opacity-60"
          >
            {exporting ? <span className="admin-spinner h-4 w-4 border-2" aria-hidden="true" /> : null}
            {exporting ? "Preparing CSV…" : "Export CSV"}
          </button>
          <PrimaryButton onClick={() => navigate("/admin/leads/new")}>Add new lead</PrimaryButton>
        </div>
      )} />
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <SearchField value={query} onChange={setQuery} placeholder="Search name, email, phone" />
          <label className="text-sm text-[#667085]">
            Source
            <select value={source} onChange={(event) => setSource(event.target.value)} className="ml-2 h-11 max-w-full rounded-full border border-[#e4dfd4] bg-white px-3 capitalize text-[#232222] outline-none">
              {sources.map((item) => <option key={item} value={item}>{item === "all" ? "All sources" : item}</option>)}
            </select>
          </label>
        </div>
        <FilterPills value={status} onChange={setStatus} options={[{ value: "all", label: "All" }, { value: "new", label: "New" }, { value: "contacted", label: "Contacted" }, { value: "qualified", label: "Qualified" }, { value: "closed", label: "Closed" }]} />
      </div>
      <ErrorNote>{error}</ErrorNote>
      {loading ? <LoadingBlock /> : (
        <Panel>
          <div className="overflow-x-auto">
            <table className="admin-table min-w-[720px] w-full text-sm">
              <thead className={tableHead}>
                <tr>
                  <th className={thClass}>Contact</th>
                  <th className={thClass}>Source</th>
                  <th className={thClass}>Status</th>
                  <th className={thClass}>Date</th>
                  <th className={thClass}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id} className="border-t border-black/5 transition hover:bg-[#fbfaf6]">
                    <td className={tdClass} data-label="Contact">
                      <button type="button" className="text-left font-medium text-[#142017]" onClick={() => navigate(`/admin/leads/${lead.id}`)}>{lead.name || "No name"}</button>
                      <p className="text-xs text-[#8a8478]">{lead.email || lead.phone || lead.subject}</p>
                    </td>
                    <td className={`${tdClass} capitalize`} data-label="Source">{lead.source}</td>
                    <td className={tdClass} data-label="Status"><StatusPill value={lead.status} /></td>
                    <td className={tdClass} data-label="Date">{formatDate(lead.createdAt)}</td>
                    <td className={`${tdClass} whitespace-nowrap`} data-label="Actions">
                      <EditButton onClick={() => navigate(`/admin/leads/${lead.id}`)} />
                      {superAdmin ? <button type="button" className="rounded-full px-3 py-1.5 text-xs font-medium text-[#b42318] hover:bg-[#fee4e2]" onClick={() => remove(lead.id)}>Delete</button> : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {leads.length === 0 ? <EmptyState title="No leads match">New enquiries from the website will show up in this list.</EmptyState> : <Pager {...pager} />}
        </Panel>
      )}
      {editor ? (
        <Modal title={editor.id ? "Edit lead" : "Add new lead"} onClose={closeEditor}>
          <ModalForm
            onSubmit={onSubmit}
            footer={(
              <>
                <button type="button" onClick={closeEditor} className="h-11 rounded-full border border-[#e4dfd4] px-5 text-sm transition hover:border-[#142017]">Cancel</button>
                <SaveButton pending={pending}>{editor.id ? "Save lead" : "Add lead"}</SaveButton>
              </>
            )}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium">Name<input value={editor.name} onChange={(event) => set("name", event.target.value)} className={fieldClass} /></label>
              <label className="block text-sm font-medium">Email<input type="email" value={editor.email} onChange={(event) => set("email", event.target.value)} className={fieldClass} /></label>
              <label className="block text-sm font-medium">Phone<input value={editor.phone} onChange={(event) => set("phone", event.target.value)} className={fieldClass} /></label>
              <label className="block text-sm font-medium">Source<input value={editor.source} onChange={(event) => set("source", event.target.value)} className={fieldClass} /></label>
            </div>
            <label className="block text-sm font-medium">Subject<input value={editor.subject || ""} onChange={(event) => set("subject", event.target.value)} className={fieldClass} /></label>
            <label className="block text-sm font-medium">Message<textarea value={editor.message || ""} onChange={(event) => set("message", event.target.value)} rows={4} className={`${fieldClass} h-auto py-3`} /></label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium">Assigned to<input value={editor.assignee || ""} onChange={(event) => set("assignee", event.target.value)} className={fieldClass} /></label>
              <label className="block text-sm font-medium">Status
                <select value={editor.status} onChange={(event) => set("status", event.target.value)} className={fieldClass}>
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="qualified">Qualified</option>
                  <option value="closed">Closed</option>
                </select>
              </label>
            </div>
            <label className="block text-sm font-medium">Notes<textarea value={editor.notes || ""} onChange={(event) => set("notes", event.target.value)} rows={3} className={`${fieldClass} h-auto py-3`} /></label>
            {Object.keys(details).length ? (
              <dl className="grid gap-2 rounded-2xl bg-[#fbfaf6] p-4 text-sm">
                {Object.entries(details).map(([key, value]) => (
                  <div key={key} className="grid gap-1 sm:grid-cols-[140px_1fr]">
                    <dt className="text-[#8a8478]">{key}</dt>
                    <dd className="break-words">{String(value)}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            <ErrorNote>{formError}</ErrorNote>
          </ModalForm>
        </Modal>
      ) : null}
    </div>
  );
}
