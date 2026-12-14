import { Blog, Cause, SiteSetting, User } from "../models/index.js";
import { env } from "../config/env.js";
import { hashPassword } from "../utils/password.js";
import { seedMenus } from "./menus.js";
import { CAUSE_GROUPS, migrateCauses, recalculateCauseTotals } from "./causes.js";

const posts = [
  ["Food Distribution Drive", "food-distribution-drive", "Nutrition", "Our food distribution programme provides nutritious meals to families in need.", "/images/blog/card-1.png"],
  ["Child Welfare and Care", "child-welfare-care", "Education", "We are committed to the safety, health, and overall development of children.", "/images/blog/card-2.png"],
  ["Community Support Programmes", "community-support-programs", "Community", "We work closely with local communities to promote sustainable development.", "/images/blog/card-3.png"],
  ["Healthcare Assistance", "healthcare-assistance", "Health", "We provide access to essential healthcare services for the communities we serve.", "/images/blog/card-4.png"],
  ["Education for All", "education-for-all", "Education", "Education is a fundamental right for every child.", "/images/blog/card-5.png"],
  ["Women’s Empowerment Initiative", "women-empowerment", "Community", "Empowering women is essential for building strong communities.", "/images/blog/card-6.png"],
];

// Copy updates for the six starter stories, applied only while a story still has its original text.
const starterUpdates = [
  ["food-distribution-drive", "Food Distribution Drive", "Our food distribution program focuses on delivering nutritious ration to families in need.", "Nutrition"],
  ["child-welfare-care", "Child Welfare & Care", "We are committed to the safety, health, and overall development of children.", "Education"],
  ["community-support-programs", "Community Support Programs", "We work closely with local communities to promote sustainable development.", "Community"],
  ["healthcare-assistance", "Healthcare Assistance", "Providing access to basic healthcare is one of our key initiatives.", "Health"],
  ["education-for-all", "Education for All", "Education is a fundamental right for every child.", "Education"],
  ["women-empowerment", "Women Empowerment Initiative", "Empowering women is essential for building strong communities.", "Community"],
];

const causes = CAUSE_GROUPS.map((group) => [group.title, group.slug, group.summary, group.image, 0, 0]);

export async function ensureDatabase() {
  if (await User.countDocuments() === 0) {
    await User.create({
      email: env.adminEmail,
      name: "Navalam Admin",
      passwordHash: hashPassword(env.adminPassword),
      role: "super_admin",
    });
  }
  if (await Blog.countDocuments() === 0) {
    await Blog.insertMany(posts.map(([title, slug, category, excerpt, image], index) => ({
      title,
      slug,
      category,
      excerpt,
      image,
      content: `${excerpt}\n\nNavalam Foundation organizes this work with local volunteers and partners. Gifts and time from the community keep the program going after a single visit.`,
      author: "Navalam Foundation",
      status: "published",
      publishedAt: new Date(Date.now() - index * 86400000),
      seoTitle: title,
      seoDescription: excerpt,
    })));
  }
  if (await Cause.countDocuments() === 0) {
    await Cause.insertMany(causes.map(([title, slug, summary, image, goalAmount, raisedAmount]) => ({
      title,
      slug,
      summary,
      description: `${summary}\n\nThe goal covers supplies, local coordination, and follow-up with the families in the program. Progress updates as confirmed gifts are recorded.`,
      image,
      gallery: [],
      goalAmount,
      raisedAmount,
      status: "active",
    })));
  }
  if (await SiteSetting.countDocuments() === 0) {
    await SiteSetting.create({ key: "site" });
  }
  // Older installs stored a placeholder email and the earlier spelling of the name.
  await SiteSetting.updateMany({ contactEmail: /@ngo\.com$/i }, { $set: { contactEmail: "" } });
  await SiteSetting.updateMany({ address: /^Nalvalam Foundation supports/ }, { $set: { address: "" } });
  await renameFoundation(Blog, ["title", "excerpt", "content", "author", "seoTitle", "seoDescription"]);
  await renameFoundation(Cause, ["title", "summary", "description"]);
  // Display names only; sign-in emails are left exactly as they are.
  await renameFoundation(User, ["name"]);
  for (const [slug, oldTitle, oldExcerpt, category] of starterUpdates) {
    const next = posts.find((post) => post[1] === slug);
    await Blog.updateOne({ slug, title: oldTitle }, { $set: { title: next[0], seoTitle: next[0] } });
    await Blog.updateOne({ slug, excerpt: oldExcerpt }, { $set: { excerpt: next[3], seoDescription: next[3] } });
    await Blog.updateOne({ slug, category: { $in: ["Cleaning food", "Childhood"] } }, { $set: { category } });
  }
  await migrateCauses();
  await recalculateCauseTotals();
  await seedMenus();
}

// The foundation is spelled "Navalam". Fix stored copy that still uses "Nalvalam".
async function renameFoundation(Model, fields) {
  const set = {};
  for (const field of fields) {
    set[field] = { $replaceAll: { input: { $ifNull: [`$${field}`, ""] }, find: "Nalvalam", replacement: "Navalam" } };
  }
  await Model.updateMany(
    { $or: fields.map((field) => ({ [field]: /Nalvalam/ })) },
    [{ $set: set }],
    // Mongoose 9 refuses update pipelines (arrays) unless this flag is set; without it the server fails to start.
    { updatePipeline: true },
  );
}
