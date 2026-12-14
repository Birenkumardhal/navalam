import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { api, inr } from "@/lib/api";
import { useConfirm, useToast } from "@/admin/feedback";
import { EditButton, EmptyState, ErrorNote, FilterPills, ImageField, LoadingBlock, Modal, ModalForm, PageTitle, Pager, Panel, PrimaryButton, SaveButton, SearchField, StatusPill, fieldClass, tableHead, tdClass, thClass, usePagedList } from "@/admin/ui";

const emptyCause = () => ({ title: "", slug: "", summary: "", description: "", image: "", goalAmount: 0, raisedAmount: 0, offlineAmount: 0, showProgress: false, status: "active", gallery: [] });

export function CausesAdmin() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const toast = useToast();
  const confirm = useConfirm();
  const isNew = location.pathname.endsWith("/new");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const { data, loading, error, reload, pager } = usePagedList("/api/admin/causes", { q: query.trim(), status });
  const causes = data?.causes ?? [];
  const [editor, setEditor] = useState(null);
  const [formError, setFormError] = useState("");
  const [pending, setPending] = useState(false);
  const opened = useRef("");

  useEffect(() => {
    const key = isNew ? "new" : (id || "");
    if (opened.current === key) return;
    if (isNew) {
      opened.current = "new";
      setEditor(emptyCause());
      setFormError("");
      return;
    }
    if (!id) {
      opened.current = "";
      setEditor(null);
      return;
    }
    opened.current = id;
    api(`/api/admin/causes/${id}`)
      .then((result) => {
        setEditor({ ...emptyCause(), ...result.cause, gallery: result.cause.gallery || [] });
        setFormError("");
      })
      .catch((err) => setFormError(err.message));
  }, [id, isNew]);

  function closeEditor() {
    opened.current = "";
    setEditor(null);
    if (location.pathname !== "/admin/causes") navigate("/admin/causes");
  }

  function set(key, value) {
    setEditor((current) => ({ ...current, [key]: value }));
  }

  async function remove(causeId) {
    if (!await confirm("Delete this cause? This cannot be undone.")) return;
    try {
      await api(`/api/admin/causes/${causeId}`, { method: "DELETE" });
      reload();
      toast.success("Data deleted successfully!");
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function onSubmit(event) {
    event.preventDefault();
    if (!editor.title.trim()) {
      setFormError("Add a title.");
      return;
    }
    setPending(true);
    setFormError("");
    try {
      const editing = Boolean(editor.id);
      await api(editing ? `/api/admin/causes/${editor.id}` : "/api/admin/causes", {
        method: editing ? "PUT" : "POST",
        body: JSON.stringify(editor),
      });
      reload();
      toast.success(editing ? "Cause updated successfully!" : "Cause added successfully!");
      closeEditor();
    } catch (err) {
      setFormError(err.message);
      toast.error(err.message);
    } finally {
      setPending(false);
    }
  }

  async function addGallery(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const body = new FormData();
    body.append("file", file);
    try {
      const data = await api("/api/admin/uploads", { method: "POST", body, timeout: 180000 });
      set("gallery", [...(editor.gallery || []), data.url]);
    } catch (err) {
      toast.error(err.message);
    }
  }

  return (
    <div>
      <PageTitle action={<PrimaryButton onClick={() => navigate("/admin/causes/new")}>Add new cause</PrimaryButton>} />
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <SearchField value={query} onChange={setQuery} placeholder="Search causes" />
        <FilterPills value={status} onChange={setStatus} options={[{ value: "all", label: "All" }, { value: "active", label: "Active" }, { value: "paused", label: "Paused" }, { value: "completed", label: "Completed" }, { value: "archived", label: "Archived" }]} />
      </div>
      <ErrorNote>{error}</ErrorNote>
      {loading ? <LoadingBlock /> : (
        <Panel>
          <div className="overflow-x-auto">
            <table className="admin-table min-w-[760px] w-full text-sm">
              <thead className={tableHead}>
                <tr>
                  <th className={thClass}>Cause</th>
                  <th className={thClass}>Progress</th>
                  <th className={thClass}>Status</th>
                  <th className={thClass}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {causes.map((cause) => {
                  const progress = cause.goalAmount ? Math.min(100, Math.round((cause.raisedAmount / cause.goalAmount) * 100)) : 0;
                  return (
                    <tr key={cause.id} className="border-t border-black/5 transition hover:bg-[#fbfaf6]">
                      <td className={tdClass} data-label="Cause">
                        <Link to={`/admin/causes/${cause.id}`} className="font-medium text-[#142017]">{cause.title}</Link>
                        <p className="text-xs text-[#8a8478]">{inr(cause.raisedAmount)} of {inr(cause.goalAmount)}</p>
                      </td>
                      <td className={tdClass} data-label="Progress">
                        <div className="h-1.5 w-36 overflow-hidden rounded-full bg-[#f3f1eb]">
                          <div className="h-full rounded-full bg-[#80b230]" style={{ width: `${progress}%` }} />
                        </div>
                        <p className="mt-1 text-xs text-[#8a8478]">{progress}%</p>
                      </td>
                      <td className={tdClass} data-label="Status"><StatusPill value={cause.status} /></td>
                      <td className={`${tdClass} whitespace-nowrap`} data-label="Actions">
                        <EditButton onClick={() => navigate(`/admin/causes/${cause.id}`)} />
                        <button type="button" className="rounded-full px-3 py-1.5 text-xs font-medium text-[#b42318] hover:bg-[#fee4e2]" onClick={() => remove(cause.id)}>Delete</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {causes.length === 0 ? <EmptyState title="No causes match">Try another word, or clear the status filter.</EmptyState> : <Pager {...pager} />}
        </Panel>
      )}
      {editor ? (
        <Modal title={editor.id ? "Edit cause" : "Add new cause"} onClose={closeEditor}>
          <ModalForm
            onSubmit={onSubmit}
            footer={(
              <>
                <button type="button" onClick={closeEditor} className="h-11 rounded-full border border-[#e4dfd4] px-5 text-sm transition hover:border-[#142017]">Cancel</button>
                <SaveButton pending={pending}>{editor.id ? "Save cause" : "Add cause"}</SaveButton>
              </>
            )}
          >
            <label className="block text-sm font-medium">Title<input required value={editor.title} onChange={(event) => set("title", event.target.value)} className={fieldClass} /></label>
            <label className="block text-sm font-medium">Slug<input value={editor.slug || ""} onChange={(event) => set("slug", event.target.value)} className={fieldClass} /></label>
            <label className="block text-sm font-medium">Summary<textarea value={editor.summary} onChange={(event) => set("summary", event.target.value)} rows={3} className={`${fieldClass} h-auto py-3`} /></label>
            <label className="block text-sm font-medium">Description<textarea value={editor.description} onChange={(event) => set("description", event.target.value)} rows={6} className={`${fieldClass} h-auto py-3`} /></label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium">Goal (₹)<input type="number" min="0" value={editor.goalAmount} onChange={(event) => set("goalAmount", Number(event.target.value))} className={fieldClass} /></label>
              <label className="block text-sm font-medium">Gifts received offline (₹)<input type="number" min="0" value={editor.offlineAmount ?? 0} onChange={(event) => set("offlineAmount", Number(event.target.value))} className={fieldClass} /></label>
            </div>
            <div className="rounded-2xl bg-[#fbfaf6] px-4 py-3 text-sm text-[#475467]">
              <p><span className="font-medium text-[#142017]">Raised so far: {inr(editor.raisedAmount || 0)}</span> (updated when you save)</p>
              <p className="mt-1 text-xs leading-5">Calculated automatically from verified online donations to this cause, plus the offline amount above (for example bank transfers you have checked). Demo-mode payments are not counted.</p>
            </div>
            <label className="flex items-start gap-3 rounded-2xl border border-[#e4dfd4] bg-[#fffcf7] px-4 py-3 text-sm">
              <input type="checkbox" className="mt-1" checked={Boolean(editor.showProgress)} onChange={(event) => set("showProgress", event.target.checked)} />
              <span><span className="font-medium text-[#142017]">Show fundraising progress on the website</span><br /><span className="text-xs text-[#667085]">Turn on only when the goal and totals are real and current.</span></span>
            </label>
            <ImageField value={editor.image || ""} onChange={(value) => set("image", value)} />
            <div className="text-sm font-medium">
              Gallery
              <div className="mt-2 flex flex-wrap gap-2">
                {(editor.gallery || []).map((url) => (
                  <button type="button" key={url} onClick={() => set("gallery", editor.gallery.filter((item) => item !== url))} className="text-xs text-[#b42318]">
                    <img src={url} alt="" className="h-16 w-24 rounded-lg object-cover" />
                    Remove
                  </button>
                ))}
              </div>
              <input type="file" accept="image/*" className="mt-2 block w-full text-sm" onChange={addGallery} />
            </div>
            <label className="block text-sm font-medium">Status
              <select value={editor.status} onChange={(event) => set("status", event.target.value)} className={fieldClass}>
                <option value="active">Active</option>
                <option value="paused">Paused</option>
                <option value="completed">Completed</option>
                <option value="archived">Archived</option>
              </select>
            </label>
            <ErrorNote>{formError}</ErrorNote>
          </ModalForm>
        </Modal>
      ) : null}
    </div>
  );
}
