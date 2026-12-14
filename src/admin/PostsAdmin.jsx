import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { api, formatDate } from "@/lib/api";
import { useConfirm, useToast } from "@/admin/feedback";
import { EditButton, EmptyState, ErrorNote, FilterPills, ImageField, LoadingBlock, Modal, ModalForm, PageTitle, Pager, Panel, PrimaryButton, SaveButton, SearchField, StatusPill, fieldClass, tableHead, tdClass, thClass, usePagedList } from "@/admin/ui";

const emptyPost = () => ({
  title: "", slug: "", excerpt: "", content: "", image: "", category: "Update", author: "Navalam Foundation", status: "draft", seoTitle: "", seoDescription: "", publishedAt: "", videoUrl: "", videoDuration: "", featured: false,
});

const categoryOptions = ["Education", "Health", "Nutrition", "Community", "Update"];

function VideoField({ value, onChange }) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function upload(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const body = new FormData();
    body.append("file", file);
    setError("");
    setPending(true);
    try {
      const data = await api("/api/admin/uploads", { method: "POST", body, timeout: 180000 });
      onChange(data.url);
    } catch (err) {
      setError(err.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="text-sm font-medium">
      <span>Video (optional)</span>
      <input value={value} onChange={(event) => onChange(event.target.value)} placeholder="https://www.youtube.com/watch?v=… or upload below" className={fieldClass} />
      <label className="mt-2 inline-flex cursor-pointer rounded-full border border-[#e4dfd4] bg-white px-4 py-2 text-xs font-normal text-[#667085] hover:border-[#80b230]">
        {pending ? "Uploading…" : "Upload MP4 or WebM (up to 60 MB)"}
        <input type="file" accept="video/mp4,video/webm" onChange={upload} className="sr-only" />
      </label>
      <p className="mt-1 text-xs font-normal text-[#8a8478]">Posts with a video appear under the Videos filter on the Impact and News page.</p>
      {error ? <p className="mt-2 text-sm font-normal text-[#c2410c]">{error}</p> : null}
    </div>
  );
}

function fromPost(post) {
  return { ...post, publishedAt: post.publishedAt ? String(post.publishedAt).slice(0, 16) : "", seoTitle: post.seoTitle || "", seoDescription: post.seoDescription || "", videoUrl: post.videoUrl || "", videoDuration: post.videoDuration || "", featured: Boolean(post.featured) };
}

export function PostsAdmin() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const toast = useToast();
  const confirm = useConfirm();
  const isNew = location.pathname.endsWith("/new");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const { data, loading, error, reload, pager } = usePagedList("/api/admin/posts", { q: query.trim(), status });
  const posts = data?.posts ?? [];
  const [editor, setEditor] = useState(null);
  const [formError, setFormError] = useState("");
  const [pending, setPending] = useState(false);
  const opened = useRef("");

  useEffect(() => {
    const key = isNew ? "new" : (id || "");
    if (opened.current === key) return;
    if (isNew) {
      opened.current = "new";
      setEditor(emptyPost());
      setFormError("");
      return;
    }
    if (!id) {
      opened.current = "";
      setEditor(null);
      return;
    }
    opened.current = id;
    api(`/api/admin/posts/${id}`)
      .then((result) => {
        setEditor(fromPost(result.post));
        setFormError("");
      })
      .catch((err) => setFormError(err.message));
  }, [id, isNew]);

  function closeEditor() {
    opened.current = "";
    setEditor(null);
    if (location.pathname !== "/admin/posts") navigate("/admin/posts");
  }

  function set(key, value) {
    setEditor((current) => ({ ...current, [key]: value }));
  }

  async function remove(postId) {
    if (!await confirm("Delete this blog? This cannot be undone.")) return;
    try {
      await api(`/api/admin/posts/${postId}`, { method: "DELETE" });
      reload();
      toast.success("Data deleted successfully!");
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function toggle(post) {
    const next = post.status === "published" ? "draft" : "published";
    try {
      await api(`/api/admin/posts/${post.id}`, { method: "PUT", body: JSON.stringify({ ...post, status: next }) });
      reload();
      toast.success("Blog updated successfully!");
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
      await api(editing ? `/api/admin/posts/${editor.id}` : "/api/admin/posts", {
        method: editing ? "PUT" : "POST",
        body: JSON.stringify(editor),
      });
      reload();
      toast.success(editing ? "Blog updated successfully!" : "Blog added successfully!");
      closeEditor();
    } catch (err) {
      setFormError(err.message);
      toast.error(err.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <div>
      <PageTitle action={<PrimaryButton onClick={() => navigate("/admin/posts/new")}>Add new blog</PrimaryButton>} />
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <SearchField value={query} onChange={setQuery} placeholder="Search title, category, author" />
        <FilterPills value={status} onChange={setStatus} options={[{ value: "all", label: "All" }, { value: "published", label: "Published" }, { value: "scheduled", label: "Scheduled" }, { value: "draft", label: "Drafts" }]} />
      </div>
      <ErrorNote>{error}</ErrorNote>
      {loading ? <LoadingBlock /> : (
        <Panel>
          <div className="overflow-x-auto">
            <table className="admin-table min-w-[720px] w-full text-sm">
              <thead className={tableHead}>
                <tr>
                  <th className={thClass}>Title</th>
                  <th className={thClass}>Status</th>
                  <th className={thClass}>Updated</th>
                  <th className={thClass}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post) => (
                  <tr key={post.id} className="border-t border-black/5 transition hover:bg-[#fbfaf6]">
                    <td className={tdClass} data-label="Title">
                      <Link to={`/admin/posts/${post.id}`} className="font-medium text-[#142017]">{post.title}</Link>
                      <p className="text-xs text-[#8a8478]">{post.category} · {post.author}</p>
                    </td>
                    <td className={tdClass} data-label="Status"><StatusPill value={post.status} /></td>
                    <td className={tdClass} data-label="Updated">{formatDate(post.updatedAt)}</td>
                    <td className={`${tdClass} whitespace-nowrap`} data-label="Actions">
                      <EditButton onClick={() => navigate(`/admin/posts/${post.id}`)} />
                      <button type="button" className="mr-3 rounded-full bg-[#e7f4d4] px-3 py-1.5 text-xs font-medium text-[#3f6212]" onClick={() => toggle(post)}>{post.status === "published" ? "Unpublish" : "Publish"}</button>
                      <button type="button" className="rounded-full px-3 py-1.5 text-xs font-medium text-[#b42318] hover:bg-[#fee4e2]" onClick={() => remove(post.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {posts.length === 0 ? <EmptyState title="No posts match">Try another word, or clear the status filter.</EmptyState> : <Pager {...pager} />}
        </Panel>
      )}
      {editor ? (
        <Modal title={editor.id ? "Edit blog" : "Add new blog"} onClose={closeEditor}>
          <ModalForm
            onSubmit={onSubmit}
            footer={(
              <>
                <button type="button" onClick={closeEditor} className="h-11 rounded-full border border-[#e4dfd4] px-5 text-sm transition hover:border-[#142017]">Cancel</button>
                <SaveButton pending={pending}>{editor.id ? "Save blog" : "Add blog"}</SaveButton>
              </>
            )}
          >
            <label className="block text-sm font-medium">Title<input required value={editor.title} onChange={(event) => set("title", event.target.value)} className={fieldClass} /></label>
            <label className="block text-sm font-medium">Slug<input value={editor.slug} onChange={(event) => set("slug", event.target.value)} placeholder="Generated from the title if left blank" className={fieldClass} /></label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium">Category<input list="post-categories" value={editor.category} onChange={(event) => set("category", event.target.value)} className={fieldClass} />
                <datalist id="post-categories">{categoryOptions.map((option) => <option key={option} value={option} />)}</datalist>
              </label>
              <label className="block text-sm font-medium">Author<input value={editor.author} onChange={(event) => set("author", event.target.value)} className={fieldClass} /></label>
            </div>
            <label className="block text-sm font-medium">Excerpt<textarea value={editor.excerpt} onChange={(event) => set("excerpt", event.target.value)} rows={3} className={`${fieldClass} h-auto py-3`} /></label>
            <label className="block text-sm font-medium">Content<textarea value={editor.content} onChange={(event) => set("content", event.target.value)} rows={8} className={`${fieldClass} h-auto py-3`} /></label>
            <ImageField value={editor.image} onChange={(value) => set("image", value)} />
            <VideoField value={editor.videoUrl} onChange={(value) => set("videoUrl", value)} />
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium">Video length<input value={editor.videoDuration} onChange={(event) => set("videoDuration", event.target.value)} placeholder="e.g. 2:18" className={fieldClass} /></label>
              <label className="flex items-center gap-3 self-end rounded-xl border border-[#e4dfd4] bg-[#fffcf7] px-3 py-3 text-sm font-medium">
                <input type="checkbox" checked={editor.featured} onChange={(event) => set("featured", event.target.checked)} />
                Feature on the Impact and News page
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium">SEO title<input value={editor.seoTitle} onChange={(event) => set("seoTitle", event.target.value)} className={fieldClass} /></label>
              <label className="block text-sm font-medium">Publish time<input type="datetime-local" value={editor.publishedAt} onChange={(event) => set("publishedAt", event.target.value)} className={fieldClass} /></label>
            </div>
            <label className="block text-sm font-medium">SEO description<textarea value={editor.seoDescription} onChange={(event) => set("seoDescription", event.target.value)} rows={2} className={`${fieldClass} h-auto py-3`} /></label>
            <label className="block text-sm font-medium">Status
              <select value={editor.status} onChange={(event) => set("status", event.target.value)} className={fieldClass}>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="scheduled">Scheduled</option>
              </select>
            </label>
            <ErrorNote>{formError}</ErrorNote>
          </ModalForm>
        </Modal>
      ) : null}
    </div>
  );
}
