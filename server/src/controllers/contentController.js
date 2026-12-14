import fs from "node:fs";
import path from "node:path";
import multer from "multer";
import { randomBytes } from "node:crypto";
import { AuditLog, Blog, Cause, Donation, Lead, SiteSetting } from "../models/index.js";
import { recordAudit } from "../services/audit.js";
import { LEGACY_CAUSE_SLUGS, recalculateCauseTotals } from "../services/causes.js";
import { hasModule } from "../permissions.js";
import { paginate, searchRegex } from "../utils/paginate.js";
import { httpError, slugify } from "../utils/slug.js";

const uploadDir = path.resolve("public/uploads");
fs.mkdirSync(uploadDir, { recursive: true });

const imageExts = [".jpg", ".jpeg", ".png", ".webp", ".gif"];
const videoExts = [".mp4", ".webm"];

export const upload = multer({
  storage: multer.diskStorage({
    destination: uploadDir,
    filename(_req, file, callback) {
      const ext = path.extname(file.originalname).toLowerCase();
      const isVideo = file.mimetype.startsWith("video/");
      const allowed = isVideo ? videoExts : imageExts;
      const safe = allowed.includes(ext) ? ext : isVideo ? ".mp4" : ".jpg";
      callback(null, `${Date.now()}-${randomBytes(4).toString("hex")}${safe}`);
    },
  }),
  limits: { fileSize: 60 * 1024 * 1024 },
  fileFilter(req, file, callback) {
    const isImage = file.mimetype.startsWith("image/");
    const isVideo = file.mimetype === "video/mp4" || file.mimetype === "video/webm";
    if (!isImage && !isVideo) {
      callback(httpError(400, "Upload an image (JPG, PNG, WebP, GIF) or a video (MP4, WebM)."));
      return;
    }
    if (isImage && Number(req.headers["content-length"] || 0) > 6 * 1024 * 1024) {
      callback(httpError(400, "Images must be 5 MB or smaller."));
      return;
    }
    callback(null, true);
  },
});

function publishedFilter() {
  const now = new Date();
  return {
    $or: [
      { status: "published", publishedAt: null },
      { status: "published", publishedAt: { $lte: now } },
      { status: "scheduled", publishedAt: { $lte: now } },
    ],
  };
}

function blogJson(blog) {
  const json = blog.toJSON();
  return json;
}

export async function listPosts(req, res) {
  const all = req.query.all === "1";
  if (all && !req.user) throw httpError(401, "Sign in required.");
  if (all && !hasModule(req.user, "posts")) throw httpError(403, "You do not have permission for this action.");
  const filter = all ? {} : publishedFilter();
  if (all && req.query.status) filter.status = String(req.query.status);
  const extra = [];
  if (req.query.category) {
    const escaped = String(req.query.category).slice(0, 60).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    extra.push({ category: new RegExp(`^${escaped}$`, "i") });
  }
  if (req.query.video === "1") extra.push({ videoUrl: { $nin: ["", null] } });
  if (req.query.featured === "1") extra.push({ featured: true });
  if (extra.length) filter.$and = [...(filter.$and || []), ...extra];
  if (all && req.query.q) {
    const rx = searchRegex(req.query.q);
    filter.$and = [...(filter.$and || []), { $or: ["title", "category", "author"].map((field) => ({ [field]: rx })) }];
  }
  const { docs, pagination } = await paginate(Blog, filter, req, { sort: { publishedAt: -1, createdAt: -1 } });
  res.json({ posts: docs.map(blogJson), pagination });
}

export async function getPostById(req, res) {
  const post = await Blog.findById(req.params.id);
  if (!post) throw httpError(404, "Post not found.");
  res.json({ post: blogJson(post) });
}

export async function getCauseById(req, res) {
  const cause = await Cause.findById(req.params.id);
  if (!cause) throw httpError(404, "Cause not found.");
  res.json({ cause });
}

export async function getPost(req, res) {
  const post = await Blog.findOne({ slug: req.params.slug });
  const now = new Date();
  const live = post && ((post.status === "published" && (!post.publishedAt || post.publishedAt <= now)) || (post.status === "scheduled" && post.publishedAt && post.publishedAt <= now));
  if (!post || (!live && !req.user)) throw httpError(404, "Post not found.");
  const sequence = await Blog.find(publishedFilter())
    .sort({ publishedAt: -1, createdAt: -1 })
    .select("title slug")
    .lean();
  const index = sequence.findIndex((item) => String(item._id) === String(post._id));
  const neighbor = (item) => (item ? { title: item.title, slug: item.slug } : null);
  res.json({
    post: blogJson(post),
    previous: index > 0 ? neighbor(sequence[index - 1]) : null,
    next: index >= 0 && index < sequence.length - 1 ? neighbor(sequence[index + 1]) : null,
  });
}

export async function savePost(req, res) {
  const existing = req.params.id ? await Blog.findById(req.params.id) : null;
  if (req.params.id && !existing) throw httpError(404, "Post not found.");
  const title = String(req.body?.title || existing?.title || "").trim();
  if (!title) throw httpError(400, "Add a title.");
  const status = ["draft", "published", "scheduled"].includes(req.body?.status) ? req.body.status : (existing?.status || "draft");
  const publishedAt = req.body?.publishedAt ? new Date(req.body.publishedAt) : (status === "published" ? (existing?.publishedAt || new Date()) : null);
  const data = {
    title,
    slug: slugify(req.body?.slug || existing?.slug || title) || `post-${Date.now()}`,
    excerpt: String(req.body?.excerpt ?? existing?.excerpt ?? ""),
    content: String(req.body?.content ?? existing?.content ?? ""),
    image: String(req.body?.image ?? existing?.image ?? ""),
    category: String(req.body?.category || existing?.category || "Update"),
    author: String(req.body?.author || existing?.author || "Navalam Foundation"),
    status,
    publishedAt: Number.isNaN(publishedAt?.getTime?.()) ? null : publishedAt,
    seoTitle: String(req.body?.seoTitle ?? existing?.seoTitle ?? ""),
    seoDescription: String(req.body?.seoDescription ?? existing?.seoDescription ?? ""),
    videoUrl: cleanVideoUrl(req.body?.videoUrl ?? existing?.videoUrl ?? ""),
    videoDuration: String(req.body?.videoDuration ?? existing?.videoDuration ?? "").trim().slice(0, 12),
    featured: req.body?.featured != null ? Boolean(req.body.featured) : Boolean(existing?.featured),
  };
  const post = existing ? await Blog.findByIdAndUpdate(existing._id, data, { new: true }) : await Blog.create(data);
  await recordAudit(req, existing ? "update" : "create", "blog", post._id, post.title);
  res.status(existing ? 200 : 201).json({ post: blogJson(post) });
}

function cleanVideoUrl(value) {
  const text = String(value || "").trim().slice(0, 500);
  if (!text) return "";
  if (text.startsWith("/uploads/") || /^https:\/\//i.test(text)) return text;
  throw httpError(400, "Video link must start with https:// or be an uploaded video.");
}

export async function deletePost(req, res) {
  const post = await Blog.findByIdAndDelete(req.params.id);
  if (!post) throw httpError(404, "Post not found.");
  await recordAudit(req, "delete", "blog", post._id, post.title);
  res.json({ ok: true });
}

export async function listCauses(req, res) {
  const filter = req.publicOnly ? { status: { $ne: "archived" } } : {};
  if (!req.publicOnly && req.query.status) filter.status = String(req.query.status);
  if (req.query.q) filter.title = searchRegex(req.query.q);
  const { docs, pagination } = await paginate(Cause, filter, req, { sort: { createdAt: 1 } });
  res.json({ causes: docs, pagination });
}

export async function getCause(req, res) {
  const slug = LEGACY_CAUSE_SLUGS[req.params.slug] || req.params.slug;
  const cause = await Cause.findOne({ slug, status: { $ne: "archived" } });
  if (!cause) throw httpError(404, "Cause not found.");
  res.json({ cause });
}

export async function saveCause(req, res) {
  const existing = req.params.id ? await Cause.findById(req.params.id) : null;
  if (req.params.id && !existing) throw httpError(404, "Cause not found.");
  const title = String(req.body?.title || existing?.title || "").trim();
  if (!title) throw httpError(400, "Add a title.");
  const status = ["active", "paused", "completed", "archived"].includes(req.body?.status) ? req.body.status : (existing?.status || "active");
  const gallery = Array.isArray(req.body?.gallery) ? req.body.gallery.map(String).slice(0, 8) : (existing?.gallery || []);
  const data = {
    title,
    slug: slugify(req.body?.slug || existing?.slug || title) || `cause-${Date.now()}`,
    summary: String(req.body?.summary ?? existing?.summary ?? ""),
    description: String(req.body?.description ?? existing?.description ?? ""),
    image: String(req.body?.image ?? existing?.image ?? ""),
    gallery,
    goalAmount: Math.max(0, Number(req.body?.goalAmount ?? existing?.goalAmount ?? 0) || 0),
    offlineAmount: Math.max(0, Math.round(Number(req.body?.offlineAmount ?? existing?.offlineAmount ?? 0) || 0)),
    showProgress: req.body?.showProgress != null ? Boolean(req.body.showProgress) : Boolean(existing?.showProgress),
    status,
  };
  let cause = existing ? await Cause.findByIdAndUpdate(existing._id, data, { new: true }) : await Cause.create(data);
  await recalculateCauseTotals(cause._id);
  cause = await Cause.findById(cause._id);
  await recordAudit(req, existing ? "update" : "create", "cause", cause._id, cause.title);
  res.status(existing ? 200 : 201).json({ cause });
}

export async function deleteCause(req, res) {
  await Donation.updateMany({ causeId: req.params.id }, { causeId: null });
  const cause = await Cause.findByIdAndDelete(req.params.id);
  if (!cause) throw httpError(404, "Cause not found.");
  await recordAudit(req, "delete", "cause", cause._id, cause.title);
  res.json({ ok: true });
}

function leadFromBody(body) {
  const details = body?.details && typeof body.details === "object" ? body.details : {};
  const name = String(body?.name || details.name || details["Full Name"] || details.Name || details["Contact Name"] || details["Organization Name"] || details["Company Name"] || "").trim();
  const email = String(body?.email || details.email || details.Email || details["Email Address"] || details["E-mail"] || "").trim();
  const phone = String(body?.phone || details.phone || details.Phone || details["Phone Number"] || details["Mobile Number"] || details["Mobile number"] || "").trim();
  const message = String(body?.message || details.message || details.Message || details["Message or Motivation"] || details["Contribution Details"] || details["Additional Notes"] || details.note || details.Note || "").trim();
  return { details, name, email, phone, message };
}

const newsletterSources = ["newsletter", "impact-news"];

export async function createLead(req, res) {
  const { details, name, email, phone, message } = leadFromBody(req.body);
  if (!name && !email && !phone) throw httpError(400, "Add a name, email, or phone number.");
  const source = String(req.body?.source || "website").slice(0, 40);
  if (newsletterSources.includes(source)) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw httpError(400, "Enter a valid email address.");
    const escaped = email.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const existing = await Lead.findOne({
      source: { $in: newsletterSources },
      email: new RegExp(`^${escaped}$`, "i"),
    });
    if (existing) throw httpError(409, "You are already subscribed!");
  }
  const lead = await Lead.create({
    source,
    name,
    email,
    phone,
    subject: String(req.body?.subject || details.subject || details.Subject || details.category || "").slice(0, 180),
    message,
    details,
    enquiryType: String(req.body?.enquiryType || req.body?.source || "website"),
    campaign: String(req.body?.campaign || details.campaign || details.utm_campaign || ""),
    status: "new",
  });
  res.status(201).json({ lead: { id: lead.id } });
}

export async function listLeads(req, res) {
  const filter = {};
  if (req.query.status) filter.status = String(req.query.status);
  if (req.query.source) filter.source = String(req.query.source);
  if (req.query.q) {
    const rx = searchRegex(req.query.q);
    filter.$or = ["name", "email", "phone", "subject"].map((field) => ({ [field]: rx }));
  }
  const [{ docs, pagination }, sources] = await Promise.all([paginate(Lead, filter, req), Lead.distinct("source")]);
  res.json({ leads: docs, pagination, sources });
}

export async function exportLeads(_req, res) {
  const leads = await Lead.find().sort({ createdAt: -1 });
  const header = ["name", "email", "phone", "source", "status", "subject", "assignee", "createdAt"];
  const lines = [header.join(",")];
  for (const lead of leads) {
    lines.push(header.map((key) => `"${String(lead[key] ?? "").replaceAll('"', '""')}"`).join(","));
  }
  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader("Content-Disposition", "attachment; filename=leads.csv");
  res.send(lines.join("\n"));
}

export async function getLead(req, res) {
  const lead = await Lead.findById(req.params.id);
  if (!lead) throw httpError(404, "Lead not found.");
  res.json({ lead });
}

export async function createAdminLead(req, res) {
  const parsed = leadFromBody(req.body);
  if (!parsed.name && !parsed.email && !parsed.phone) throw httpError(400, "Add a name, email, or phone number.");
  const status = ["new", "contacted", "qualified", "closed"].includes(req.body?.status) ? req.body.status : "new";
  const lead = await Lead.create({
    source: String(req.body?.source || "admin").slice(0, 40),
    name: parsed.name.slice(0, 120),
    email: parsed.email.slice(0, 180),
    phone: parsed.phone.slice(0, 40),
    subject: String(req.body?.subject || "").slice(0, 180),
    message: parsed.message.slice(0, 4000),
    details: parsed.details,
    enquiryType: String(req.body?.source || "admin"),
    campaign: String(req.body?.campaign || ""),
    status,
    assignee: String(req.body?.assignee || "").slice(0, 80),
    notes: String(req.body?.notes || "").slice(0, 2000),
  });
  await recordAudit(req, "create", "lead", lead._id, lead.name || lead.email);
  res.status(201).json({ lead });
}

export async function updateLead(req, res) {
  const lead = await Lead.findById(req.params.id);
  if (!lead) throw httpError(404, "Lead not found.");
  if (req.body?.status && ["new", "contacted", "qualified", "closed"].includes(req.body.status)) lead.status = req.body.status;
  if (req.body?.name != null) lead.name = String(req.body.name).trim().slice(0, 120);
  if (req.body?.email != null) lead.email = String(req.body.email).trim().slice(0, 180);
  if (req.body?.phone != null) lead.phone = String(req.body.phone).trim().slice(0, 40);
  if (req.body?.source != null) lead.source = String(req.body.source).trim().slice(0, 40);
  if (req.body?.subject != null) lead.subject = String(req.body.subject).trim().slice(0, 180);
  if (req.body?.message != null) lead.message = String(req.body.message).trim().slice(0, 4000);
  if (req.body?.assignee != null) lead.assignee = String(req.body.assignee).slice(0, 80);
  if (req.body?.notes != null) lead.notes = String(req.body.notes).slice(0, 2000);
  if (!lead.name && !lead.email && !lead.phone) throw httpError(400, "Add a name, email, or phone number.");
  await lead.save();
  await recordAudit(req, "update", "lead", lead._id, `${lead.name || lead.email} · ${lead.status}`);
  res.json({ lead });
}

export async function deleteLead(req, res) {
  const lead = await Lead.findByIdAndDelete(req.params.id);
  if (!lead) throw httpError(404, "Lead not found.");
  await recordAudit(req, "delete", "lead", lead._id, lead.name || lead.email);
  res.json({ ok: true });
}

export async function dashboard(_req, res) {
  const since = new Date();
  since.setMonth(since.getMonth() - 6);
  since.setDate(1);
  const [posts, published, leads, newLeads, causes, donations, recentLeads, recentDonations, leadSources, chartDonations, causeProgress, activeCauses] = await Promise.all([
    Blog.countDocuments(),
    Blog.countDocuments({ status: "published" }),
    Lead.countDocuments(),
    Lead.countDocuments({ status: "new" }),
    Cause.countDocuments(),
    Donation.find({ status: "successful" }),
    Lead.find().sort({ createdAt: -1 }).limit(5),
    Donation.find().sort({ createdAt: -1 }).limit(5).populate("causeId"),
    Lead.aggregate([{ $group: { _id: "$source", count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
    Donation.find({ status: "successful", createdAt: { $gte: since } }, { amount: 1, status: 1, createdAt: 1 }),
    Cause.find({ status: { $ne: "archived" } }).sort({ createdAt: 1 }).limit(5),
    Cause.countDocuments({ status: "active" }),
  ]);
  const raised = donations.reduce((sum, item) => sum + item.amount, 0);
  res.json({
    summary: { posts, published, leads, newLeads, causes, donations: donations.length, raised },
    recentLeads,
    activeCauses,
    leadSources: leadSources.map((item) => [item._id, item.count]),
    chartDonations: chartDonations.map((item) => ({ amount: item.amount, status: item.status, createdAt: item.createdAt })),
    causeProgress,
    recentDonations: recentDonations.map((item) => ({
      ...item.toJSON(),
      cause: item.causeId && item.causeId.title ? { title: item.causeId.title, slug: item.causeId.slug } : null,
    })),
  });
}

export async function listDonations(req, res) {
  const filter = {};
  if (req.query.status) filter.status = String(req.query.status);
  if (req.query.type) filter.type = String(req.query.type);
  if (req.query.q) {
    const rx = searchRegex(req.query.q);
    filter.$or = ["donorName", "email", "transactionId", "orderReference"].map((field) => ({ [field]: rx }));
  }
  const [{ docs, pagination }, raised] = await Promise.all([
    paginate(Donation, filter, req, { populate: "causeId" }),
    Donation.aggregate([{ $match: { ...filter, status: "successful" } }, { $group: { _id: null, total: { $sum: "$amount" } } }]),
  ]);
  res.json({
    donations: docs.map((item) => ({
      ...item.toJSON(),
      cause: item.causeId && item.causeId.title ? { id: String(item.causeId._id), title: item.causeId.title, slug: item.causeId.slug } : null,
    })),
    pagination,
    raised: raised[0]?.total || 0,
  });
}

export async function getDonation(req, res) {
  const donation = await Donation.findById(req.params.id).populate("causeId");
  if (!donation) throw httpError(404, "Donation not found.");
  const history = await Donation.find({ email: donation.email }).sort({ createdAt: -1 });
  const cause = donation.causeId && donation.causeId.title ? donation.causeId : null;
  res.json({
    donation: {
      ...donation.toJSON(),
      causeId: cause ? String(cause._id) : donation.causeId,
      cause: cause ? { title: cause.title, slug: cause.slug } : null,
    },
    history,
  });
}

export async function receipt(req, res) {
  const donation = await Donation.findById(req.params.id).populate("causeId");
  if (!donation) throw httpError(404, "Donation not found.");
  const cause = donation.causeId && donation.causeId.title ? { title: donation.causeId.title, slug: donation.causeId.slug } : null;
  res.json({
    donation: {
      id: donation.id,
      donorName: donation.donorName,
      amount: donation.amount,
      currency: donation.currency,
      type: donation.type,
      method: donation.method,
      status: donation.status,
      transactionId: donation.transactionId || donation.orderReference,
      paidAt: donation.paidAt,
      createdAt: donation.createdAt,
      cause,
    },
  });
}

export async function saveUpload(req, res) {
  if (!req.file) throw httpError(400, "Choose a file to upload.");
  const type = req.file.mimetype.startsWith("video/") ? "video" : "image";
  res.status(201).json({ url: `/uploads/${req.file.filename}`, type });
}

export async function getSettings(_req, res) {
  const settings = await SiteSetting.findOne({ key: "site" }) || await SiteSetting.create({ key: "site" });
  res.json({ settings });
}

const SETTING_FIELDS = [
  "legalName", "registrationNumber", "pan", "taxExemption",
  "contactEmail", "phone", "address", "city", "paymentGateway",
  "facebook", "instagram", "twitter", "linkedin", "youtube", "pinterest",
  "bankAccountName", "bankAccountNumber", "bankIfsc", "bankName", "bankBranch", "upiId", "upiQr",
];
const URL_FIELDS = ["facebook", "instagram", "twitter", "linkedin", "youtube", "pinterest"];

function cleanMediaPath(value) {
  const text = String(value || "").trim().slice(0, 500);
  if (!text) return "";
  if (text.startsWith("/") && !text.startsWith("//")) return text;
  if (/^https:\/\//i.test(text)) return text;
  return "";
}

export async function updateSettings(req, res) {
  const update = {};
  for (const field of SETTING_FIELDS) {
    if (req.body?.[field] == null) continue;
    let value = String(req.body[field]).trim().slice(0, field === "address" || field === "taxExemption" ? 600 : 240);
    if (URL_FIELDS.includes(field) && value && !/^https?:\/\//i.test(value)) {
      throw httpError(400, "Social links must be full web addresses starting with https://");
    }
    if (field === "contactEmail" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      throw httpError(400, "Enter a valid contact email.");
    }
    if (field === "upiQr") value = cleanMediaPath(value);
    update[field] = value;
  }
  if (Array.isArray(req.body?.heroSlides)) {
    update.heroSlides = req.body.heroSlides.slice(0, 10).map((slide) => ({
      type: slide?.type === "video" ? "video" : "image",
      src: cleanMediaPath(slide?.src),
      poster: cleanMediaPath(slide?.poster),
      alt: String(slide?.alt || "").trim().slice(0, 200),
    })).filter((slide) => slide.src);
  }
  const settings = await SiteSetting.findOneAndUpdate({ key: "site" }, update, { new: true, upsert: true, runValidators: true });
  await recordAudit(req, "update", "settings", settings._id, "Updated website settings");
  res.json({ settings });
}

export async function listAudit(req, res) {
  const { docs, pagination } = await paginate(AuditLog, {}, req, { limit: 20 });
  res.json({ logs: docs, pagination });
}
