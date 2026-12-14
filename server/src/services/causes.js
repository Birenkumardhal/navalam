import mongoose from "mongoose";
import { Cause, Donation, SiteSetting } from "../models/index.js";

// The five cause groups used across the site (Our Causes page, menus, and donation forms).
export const CAUSE_GROUPS = [
  {
    slug: "education-child-welfare",
    title: "Education and Child Welfare",
    summary: "Learning materials, volunteer guidance, and caring support so children can stay safe, healthy, and in school.",
    image: "/images/programs/education-support.png",
    from: ["education-support"],
  },
  {
    slug: "health-nutrition",
    title: "Health and Nutrition",
    summary: "Preventive healthcare guidance, referrals, and nutritious food support for children and families.",
    image: "/images/programs/health-wellness.png",
    from: ["health-wellness", "supplying-nutrition"],
  },
  {
    slug: "livelihoods-empowerment",
    title: "Livelihoods and Empowerment",
    summary: "Practical support for smallholder farmers and women building skills and livelihood opportunities.",
    image: "/images/programs/supporting-farmers.png",
    from: ["supporting-farmers"],
  },
  {
    slug: "community-development",
    title: "Community Development",
    summary: "Local skills, youth engagement, shared spaces, and short-term support shaped with residents.",
    image: "/images/programs/community-development.png",
    from: ["community-development"],
  },
  {
    slug: "environmental-sustainability",
    title: "Environmental Sustainability",
    summary: "Tree planting, water awareness, and community clean-ups that protect the land, water, and air.",
    image: "/images/programs/environmental-initiatives.png",
    from: ["environmental-initiatives"],
  },
];

// Old cause addresses keep working after the merge.
export const LEGACY_CAUSE_SLUGS = Object.fromEntries(
  CAUSE_GROUPS.flatMap((group) => group.from.filter((slug) => slug !== group.slug).map((slug) => [slug, group.slug])),
);

// Raised totals before this release were typed by hand when the site was seeded.
const SEEDED_RAISED = {
  "education-support": 185000,
  "health-wellness": 142000,
  "community-development": 96000,
  "supporting-farmers": 128000,
  "environmental-initiatives": 74000,
  "supplying-nutrition": 310000,
};

const countable = { status: "successful", causeId: { $ne: null }, razorpayPaymentId: { $not: /^demo_/ } };

/** Raised = verified online gifts for the cause + gifts recorded offline by an admin. */
export async function recalculateCauseTotals(causeId = null) {
  const match = { ...countable };
  if (causeId) match.causeId = new mongoose.Types.ObjectId(String(causeId));
  const sums = await Donation.aggregate([{ $match: match }, { $group: { _id: "$causeId", total: { $sum: "$amount" } } }]);
  const online = new Map(sums.map((row) => [String(row._id), row.total]));
  const causes = causeId ? await Cause.find({ _id: causeId }) : await Cause.find({});
  for (const cause of causes) {
    const raised = (online.get(String(cause._id)) || 0) + (cause.offlineAmount || 0);
    if (cause.raisedAmount !== raised) await Cause.updateOne({ _id: cause._id }, { $set: { raisedAmount: raised } });
  }
  await Donation.updateMany({ ...match }, { $set: { appliedToCause: true } });
}

async function hasRun(name) {
  const settings = await SiteSetting.findOne({ key: "site" }).lean();
  return Boolean(settings?.migrations?.includes(name));
}

async function markRun(name) {
  await SiteSetting.updateOne({ key: "site" }, { $addToSet: { migrations: name } }, { upsert: true });
}

/** One-time: separate hand-typed totals from real gifts, then merge the six seeded causes into five groups. */
export async function migrateCauses() {
  if (!(await hasRun("cause-offline-amounts"))) {
    const sums = await Donation.aggregate([{ $match: countable }, { $group: { _id: "$causeId", total: { $sum: "$amount" } } }]);
    const online = new Map(sums.map((row) => [String(row._id), row.total]));
    for (const cause of await Cause.find({ offlineAmount: { $exists: false } }).lean()) {
      const verified = online.get(String(cause._id)) || 0;
      const manual = SEEDED_RAISED[cause.slug] === cause.raisedAmount ? 0 : Math.max(0, (cause.raisedAmount || 0) - verified);
      await Cause.updateOne({ _id: cause._id }, { $set: { offlineAmount: manual, showProgress: false } });
    }
    await markRun("cause-offline-amounts");
  }

  if (!(await hasRun("cause-groups-v1"))) {
    for (const group of CAUSE_GROUPS) {
      if (await Cause.exists({ slug: group.slug })) continue;
      const [primary, ...rest] = group.from;
      const base = await Cause.findOne({ slug: primary });
      if (base) {
        base.slug = group.slug;
        base.title = group.title;
        base.summary = group.summary;
        await base.save();
        for (const slug of rest) {
          const old = await Cause.findOne({ slug });
          if (!old) continue;
          await Donation.updateMany({ causeId: old._id }, { $set: { causeId: base._id } });
          base.goalAmount = (base.goalAmount || 0) + (old.goalAmount || 0);
          base.offlineAmount = (base.offlineAmount || 0) + (old.offlineAmount || 0);
          await base.save();
          await Cause.deleteOne({ _id: old._id });
        }
      } else if (await Cause.countDocuments() > 0) {
        await Cause.create({ ...group, description: group.summary, status: "active", showProgress: false });
      }
    }
    await markRun("cause-groups-v1");
  }
}
