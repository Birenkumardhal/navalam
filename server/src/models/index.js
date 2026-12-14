import mongoose from "mongoose";

function withId(schema) {
  schema.set("toJSON", {
    virtuals: true,
    versionKey: false,
    transform(_doc, ret) {
      ret.id = String(ret._id);
      delete ret._id;
      delete ret.passwordHash;
      return ret;
    },
  });
}

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  name: { type: String, required: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ["super_admin", "content_manager"], default: "content_manager" },
  access: { type: [String], default: undefined },
}, { timestamps: true });
withId(userSchema);

const sessionSchema = new mongoose.Schema({
  tokenHash: { type: String, required: true, unique: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  expiresAt: { type: Date, required: true },
}, { timestamps: true });

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  excerpt: { type: String, default: "" },
  content: { type: String, default: "" },
  image: { type: String, default: "" },
  category: { type: String, default: "Update" },
  author: { type: String, default: "Navalam Foundation" },
  status: { type: String, enum: ["draft", "published", "scheduled"], default: "draft" },
  publishedAt: { type: Date, default: null },
  seoTitle: { type: String, default: "" },
  seoDescription: { type: String, default: "" },
  videoUrl: { type: String, default: "" },
  videoDuration: { type: String, default: "" },
  featured: { type: Boolean, default: false },
}, { timestamps: true });
withId(blogSchema);
blogSchema.index({ status: 1, publishedAt: 1 });

const causeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  summary: { type: String, default: "" },
  description: { type: String, default: "" },
  image: { type: String, default: "" },
  gallery: { type: [String], default: [] },
  goalAmount: { type: Number, default: 0 },
  // raisedAmount is calculated: verified online gifts + offlineAmount (see services/causes.js).
  raisedAmount: { type: Number, default: 0 },
  offlineAmount: { type: Number, default: 0 },
  showProgress: { type: Boolean, default: false },
  status: { type: String, enum: ["active", "paused", "completed", "archived"], default: "active" },
}, { timestamps: true });
withId(causeSchema);

const leadSchema = new mongoose.Schema({
  source: { type: String, default: "website" },
  name: { type: String, default: "" },
  email: { type: String, default: "" },
  phone: { type: String, default: "" },
  status: { type: String, enum: ["new", "contacted", "qualified", "closed"], default: "new" },
  subject: { type: String, default: "" },
  message: { type: String, default: "" },
  details: { type: mongoose.Schema.Types.Mixed, default: {} },
  enquiryType: { type: String, default: "" },
  assignee: { type: String, default: "" },
  notes: { type: String, default: "" },
  campaign: { type: String, default: "" },
}, { timestamps: true });
withId(leadSchema);
leadSchema.index({ status: 1, createdAt: -1 });
leadSchema.index({ source: 1 });

const donationSchema = new mongoose.Schema({
  donorName: { type: String, required: true },
  email: { type: String, default: "" },
  phone: { type: String, default: "" },
  amount: { type: Number, required: true },
  currency: { type: String, default: "INR" },
  type: { type: String, enum: ["one-time", "monthly"], default: "one-time" },
  method: { type: String, default: "UPI" },
  status: { type: String, enum: ["pending", "successful", "failed", "refunded"], default: "pending" },
  transactionId: { type: String, default: "" },
  orderReference: { type: String, required: true, unique: true },
  razorpayOrderId: { type: String, default: "" },
  razorpayPaymentId: { type: String, default: "" },
  causeId: { type: mongoose.Schema.Types.ObjectId, ref: "Cause", default: null },
  appliedToCause: { type: Boolean, default: false },
  paidAt: { type: Date, default: null },
}, { timestamps: true });
withId(donationSchema);
donationSchema.index({ email: 1, createdAt: -1 });
donationSchema.index({ status: 1, createdAt: -1 });

const paymentEventSchema = new mongoose.Schema({
  eventId: { type: String, required: true, unique: true },
  type: { type: String, required: true },
  donationId: { type: mongoose.Schema.Types.ObjectId, ref: "Donation", default: null },
  status: { type: String, default: "processed" },
}, { timestamps: true });
withId(paymentEventSchema);

const heroSlideSchema = new mongoose.Schema({
  type: { type: String, enum: ["image", "video"], default: "image" },
  src: { type: String, required: true },
  poster: { type: String, default: "" },
  alt: { type: String, default: "" },
}, { _id: false });

const siteSettingSchema = new mongoose.Schema({
  key: { type: String, unique: true, default: "site" },
  legalName: { type: String, default: "Navalam Foundation" },
  registrationNumber: { type: String, default: "" },
  pan: { type: String, default: "" },
  taxExemption: { type: String, default: "" },
  contactEmail: { type: String, default: "" },
  phone: { type: String, default: "" },
  address: { type: String, default: "" },
  city: { type: String, default: "" },
  paymentGateway: { type: String, default: "Razorpay" },
  facebook: { type: String, default: "" },
  instagram: { type: String, default: "" },
  twitter: { type: String, default: "" },
  linkedin: { type: String, default: "" },
  youtube: { type: String, default: "" },
  pinterest: { type: String, default: "" },
  bankAccountName: { type: String, default: "" },
  bankAccountNumber: { type: String, default: "" },
  bankIfsc: { type: String, default: "" },
  bankName: { type: String, default: "" },
  bankBranch: { type: String, default: "" },
  upiId: { type: String, default: "" },
  upiQr: { type: String, default: "" },
  heroSlides: { type: [heroSlideSchema], default: [] },
  migrations: { type: [String], default: [] },
}, { timestamps: true });
withId(siteSettingSchema);

// Navigation menus managed from Admin → Menus. `items` is a nested tree:
// [{ id, label, url, target, highlight, children: [...] }], cleaned by services/menus.js before saving.
const menuSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  items: { type: mongoose.Schema.Types.Mixed, default: () => [] },
}, { timestamps: true, minimize: false });
withId(menuSchema);

const auditLogSchema = new mongoose.Schema({
  actorEmail: { type: String, default: "" },
  action: { type: String, required: true },
  entity: { type: String, default: "" },
  entityId: { type: String, default: "" },
  summary: { type: String, default: "" },
}, { timestamps: true });
withId(auditLogSchema);
auditLogSchema.index({ createdAt: -1 });

function model(name, schema) {
  return mongoose.models[name] || mongoose.model(name, schema);
}

export const User = model("User", userSchema);
export const Session = model("Session", sessionSchema);
export const Blog = model("Blog", blogSchema);
export const Cause = model("Cause", causeSchema);
export const Lead = model("Lead", leadSchema);
export const Donation = model("Donation", donationSchema);
export const PaymentEvent = model("PaymentEvent", paymentEventSchema);
export const SiteSetting = model("SiteSetting", siteSettingSchema);
export const AuditLog = model("AuditLog", auditLogSchema);
export const Menu = model("Menu", menuSchema);
