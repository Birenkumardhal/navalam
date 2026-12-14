import { ProgramDetailPage } from "@/components/sections/programs/ProgramDetailPage";
import { FaAppleWhole, FaBasketShopping, FaBowlFood, FaChartLine } from "react-icons/fa6";


export function SupplyingNutritionPage() {
  return (
    <ProgramDetailPage
      titleLead="Nutrition"
      titleRest="Support"
      subtitle="Providing nutritious meals and food assistance to help children grow, learn, and stay healthy."
      heroImage="/images/programs/nutritional-food.png"
      detailLead="Nutrition"
      detailRest="Support"
      detailIntro="Reliable nutrition helps children stay healthy, attend school, and learn with energy."
      detailBody="Navalam Foundation aims to support children and families through nutritious meals, food assistance, and practical nutrition guidance. We hope to work with local partners to help families access balanced food and respond to periods of food insecurity. Our approach will be shaped by community needs and delivered with dignity."
      detailImage="/images/food-distribution/hero.png"
      detailAlt="Nutritious food being prepared for families"
      ctaHref="/donate/one-time?cause=health-nutrition"
      objectivesTitle="How We Aim to Support Nutrition"
      objectives={[
        { title: "Nutritious Meal Support", description: "We aim to help children access nutritious meals that support healthy growth, learning, and well-being.", icon: <FaBowlFood /> },
        { title: "Family Food Support", description: "We aim to provide food assistance that helps families maintain more reliable access to nutritious meals.", icon: <FaBasketShopping /> },
        { title: "Child Nutrition Guidance", description: "With qualified partners, we aim to share age-appropriate nutrition guidance and help families seek professional advice when needed.", icon: <FaChartLine /> },
        { title: "Nutrition Awareness", description: "We aim to share practical guidance on balanced meals using affordable, locally available foods.", icon: <FaAppleWhole /> },
      ]}
      gallery={[
        { src: "/images/programs/nutritional-food.png", alt: "Nutritious food prepared for children" },
        { src: "/images/food-distribution/hero.png", alt: "A community food distribution" },
        { src: "/images/food-distribution/circle-2.png", alt: "Children receiving a meal" },
        { src: "/images/food-distribution/circle-4.png", alt: "Families sharing food together" },
        { src: "/images/news-announcements/food-distribution.png", alt: "Food supplies ready for distribution" },
        { src: "/images/blog/card-1.png", alt: "Grain and staples for family meals" },
      ]}
    />
  );
}
