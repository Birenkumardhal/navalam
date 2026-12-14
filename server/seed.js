import { prisma } from "./db.js";
import { hashPassword } from "./password.js";

export const ADMIN_EMAIL = "admin@nalvalam.local";
export const ADMIN_PASSWORD = "Navalam@2026";

const posts = [
  ["Food Distribution Drive", "food-distribution-drive", "Cleaning food", "Our food distribution program focuses on delivering nutritious ration to families in need.", "/images/blog/card-1.png"],
  ["Child Welfare & Care", "child-welfare-care", "Childhood", "We are committed to the safety, health, and overall development of children.", "/images/blog/card-2.png"],
  ["Community Support Programs", "community-support-programs", "Community", "We work closely with local communities to promote sustainable development.", "/images/blog/card-3.png"],
  ["Healthcare Assistance", "healthcare-assistance", "Health", "Providing access to basic healthcare is one of our key initiatives.", "/images/blog/card-4.png"],
  ["Education for All", "education-for-all", "Education", "Education is a fundamental right for every child.", "/images/blog/card-5.png"],
  ["Women Empowerment Initiative", "women-empowerment", "Community", "Empowering women is essential for building strong communities.", "/images/blog/card-6.png"],
];

const causes = [
  ["Education Support", "education-support", "Learning materials, classes, and mentoring so children can stay in school.", "/images/programs/education-support.png", 500000, 185000],
  ["Health & Wellness", "health-wellness", "Health camps and guidance for families who cannot easily reach a clinic.", "/images/programs/health-wellness.png", 400000, 142000],
  ["Community Development", "community-development", "Local programs shaped with the people who use them.", "/images/programs/community-development.png", 350000, 96000],
  ["Supporting Farmers", "supporting-farmers", "Seasonal guidance and inputs for small farming families.", "/images/programs/supporting-farmers.png", 450000, 128000],
  ["Environmental Initiatives", "environmental-initiatives", "Tree planting, clean shared spaces, and simple ways to save water.", "/images/programs/environmental-initiatives.png", 250000, 74000],
  ["Supplying Nutritional Food", "supplying-nutrition", "Meals and food support so children can grow and learn.", "/images/programs/nutritional-food.png", 600000, 310000],
];

export async function ensureDatabase() {
  const users = await prisma.user.count();
  if (users === 0) {
    await prisma.user.create({
      data: {
        email: ADMIN_EMAIL,
        name: "Navalam Admin",
        passwordHash: hashPassword(ADMIN_PASSWORD),
      },
    });
  }

  const postCount = await prisma.post.count();
  if (postCount === 0) {
    await prisma.post.createMany({
      data: posts.map(([title, slug, category, excerpt, image], index) => ({
        title,
        slug,
        category,
        excerpt,
        image,
        content: `${excerpt}\n\nNavalam Foundation organizes this work with local volunteers and partners. Gifts and time from the community keep the program going after a single visit.`,
        author: "Navalam Foundation",
        status: "published",
        publishedAt: new Date(Date.now() - index * 86400000),
      })),
    });
  }

  const causeCount = await prisma.cause.count();
  if (causeCount === 0) {
    await prisma.cause.createMany({
      data: causes.map(([title, slug, summary, image, goalAmount, raisedAmount]) => ({
        title,
        slug,
        summary,
        description: `${summary}\n\nThe goal covers supplies, local coordination, and follow-up with the families in the program. Progress updates as confirmed gifts are recorded.`,
        image,
        goalAmount,
        raisedAmount,
        status: "active",
      })),
    });
  }
}
