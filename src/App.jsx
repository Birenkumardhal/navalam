import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SitePage } from "@/components/layout/SitePage";
import { Footer } from "@/components/sections/Footer";
import Home, { pageMeta as homeMeta } from "@/pages/Home";
import AboutPage, { pageMeta as aboutMeta } from "@/pages/AboutPage";
import AboutDonationPage, {
  pageMeta as donationMeta,
} from "@/pages/AboutDonationPage";
import AboutBankDetailsPage, {
  pageMeta as bankDetailsMeta,
} from "@/pages/AboutBankDetailsPage";
import AboutInKindSupportPage, {
  pageMeta as inKindMeta,
} from "@/pages/AboutInKindSupportPage";
import AboutMonthlyGivingPage, {
  pageMeta as monthlyGivingMeta,
} from "@/pages/AboutMonthlyGivingPage";
import AboutOneTimeDonationPage, {
  pageMeta as oneTimeMeta,
} from "@/pages/AboutOneTimeDonationPage";
import AboutGetInvolvedPage, {
  pageMeta as getInvolvedMeta,
} from "@/pages/AboutGetInvolvedPage";
import AboutVolunteerPage, {
  pageMeta as volunteerMeta,
} from "@/pages/AboutVolunteerPage";
import AboutPartnerWithUsPage, {
  pageMeta as partnerMeta,
} from "@/pages/AboutPartnerWithUsPage";
import AboutCsrPage, { pageMeta as csrMeta } from "@/pages/AboutCsrPage";
import AboutBecomeTrusteePage, {
  pageMeta as trusteeMeta,
} from "@/pages/AboutBecomeTrusteePage";
import AboutImpactNewsPage, {
  pageMeta as impactNewsMeta,
} from "@/pages/AboutImpactNewsPage";
import AboutNewsAnnouncementsPage, {
  pageMeta as newsAnnouncementsMeta,
} from "@/pages/AboutNewsAnnouncementsPage";
import AboutLeadershipPage, {
  pageMeta as leadershipMeta,
} from "@/pages/AboutLeadershipPage";
import AboutMissionPage, {
  pageMeta as missionMeta,
} from "@/pages/AboutMissionPage";
import AboutProgramsPage, {
  pageMeta as programsMeta,
} from "@/pages/AboutProgramsPage";
import AboutEducationSupportPage, {
  pageMeta as educationMeta,
} from "@/pages/AboutEducationSupportPage";
import AboutHealthWellnessPage, {
  pageMeta as healthMeta,
} from "@/pages/AboutHealthWellnessPage";
import AboutEnvironmentalInitiativesPage, {
  pageMeta as environmentMeta,
} from "@/pages/AboutEnvironmentalInitiativesPage";
import AboutSupportingFarmersPage, {
  pageMeta as farmersMeta,
} from "@/pages/AboutSupportingFarmersPage";
import AboutCommunityDevelopmentPage, {
  pageMeta as communityMeta,
} from "@/pages/AboutCommunityDevelopmentPage";
import AboutSupplyingNutritionPage, {
  pageMeta as nutritionMeta,
} from "@/pages/AboutSupplyingNutritionPage";
import AboutFoodDistributionDrivePage, {
  pageMeta as foodDriveMeta,
} from "@/pages/AboutFoodDistributionDrivePage";
import AboutChildWelfarePage, {
  pageMeta as childWelfareMeta,
} from "@/pages/AboutChildWelfarePage";
import AboutCommunitySupportPage, {
  pageMeta as communitySupportMeta,
} from "@/pages/AboutCommunitySupportPage";
import AboutHealthcareAssistancePage, {
  pageMeta as healthcareMeta,
} from "@/pages/AboutHealthcareAssistancePage";
import AboutEducationForAllPage, {
  pageMeta as educationForAllMeta,
} from "@/pages/AboutEducationForAllPage";
import AboutWomenEmpowermentPage, {
  pageMeta as womenEmpowermentMeta,
} from "@/pages/AboutWomenEmpowermentPage";
import AboutVisionPage, { pageMeta as visionMeta } from "@/pages/AboutVisionPage";
import BlogRoutePage, { pageMeta as blogMeta } from "@/pages/BlogRoutePage";
import PrivacyPolicyTermsPage, {
  pageMeta as termsMeta,
} from "@/pages/PrivacyPolicyTermsPage";
import TermsOfUseRoutePage, {
  pageMeta as termsOfUseMeta,
} from "@/pages/TermsOfUseRoutePage";
import RefundPolicyRoutePage, {
  pageMeta as refundMeta,
} from "@/pages/RefundPolicyRoutePage";
import ContactRoutePage, {
  pageMeta as contactMeta,
} from "@/pages/ContactRoutePage";
import SiteCreditsRoutePage, {
  pageMeta as siteCreditsMeta,
} from "@/pages/SiteCreditsRoutePage";
import BlogArticlePage, { pageMeta as articleMeta } from "@/pages/BlogArticlePage";
import CauseDetailPage, { pageMeta as causeMeta } from "@/pages/CauseDetailPage";
import DonationThankYouPage, { pageMeta as thankYouMeta } from "@/pages/DonationThankYouPage";
import NotFoundPage, { pageMeta as notFoundMeta } from "@/pages/NotFoundPage";
import AdminApp from "@/admin/AdminApp";
import { DemoCheckoutHost } from "@/components/sections/donation/DemoCheckoutModal";

const routes = [
  { path: "/", Component: Home, ...homeMeta },
  { path: "/about", Component: AboutPage, ...aboutMeta },
  { path: "/donate", Component: AboutDonationPage, ...donationMeta },
  {
    path: "/donate/bank-details",
    Component: AboutBankDetailsPage,
    ...bankDetailsMeta,
  },
  {
    path: "/donate/in-kind-support",
    Component: AboutInKindSupportPage,
    ...inKindMeta,
  },
  {
    path: "/donate/monthly-giving",
    Component: AboutMonthlyGivingPage,
    ...monthlyGivingMeta,
  },
  {
    path: "/donate/one-time",
    Component: AboutOneTimeDonationPage,
    ...oneTimeMeta,
  },
  {
    path: "/get-involved",
    Component: AboutGetInvolvedPage,
    ...getInvolvedMeta,
  },
  {
    path: "/get-involved/volunteer",
    Component: AboutVolunteerPage,
    ...volunteerMeta,
  },
  {
    path: "/get-involved/partner-with-us",
    Component: AboutPartnerWithUsPage,
    ...partnerMeta,
  },
  {
    path: "/get-involved/csr",
    Component: AboutCsrPage,
    ...csrMeta,
  },
  {
    path: "/get-involved/become-a-trustee",
    Component: AboutBecomeTrusteePage,
    ...trusteeMeta,
  },
  {
    path: "/about/impact-news",
    Component: AboutImpactNewsPage,
    ...impactNewsMeta,
  },
  {
    path: "/about/impact-news/providing-nutritious-food",
    Component: AboutNewsAnnouncementsPage,
    ...newsAnnouncementsMeta,
  },
  {
    path: "/about/leadership",
    Component: AboutLeadershipPage,
    ...leadershipMeta,
  },
  { path: "/about/mission", Component: AboutMissionPage, ...missionMeta },
  { path: "/programs", Component: AboutProgramsPage, ...programsMeta },
  {
    path: "/programs/education-support",
    Component: AboutEducationSupportPage,
    ...educationMeta,
  },
  {
    path: "/programs/health-wellness",
    Component: AboutHealthWellnessPage,
    ...healthMeta,
  },
  {
    path: "/programs/environmental-initiatives",
    Component: AboutEnvironmentalInitiativesPage,
    ...environmentMeta,
  },
  {
    path: "/programs/supporting-farmers",
    Component: AboutSupportingFarmersPage,
    ...farmersMeta,
  },
  {
    path: "/programs/community-development",
    Component: AboutCommunityDevelopmentPage,
    ...communityMeta,
  },
  {
    path: "/programs/supplying-nutrition",
    Component: AboutSupplyingNutritionPage,
    ...nutritionMeta,
  },
  {
    path: "/programs/food-distribution-drive",
    Component: AboutFoodDistributionDrivePage,
    ...foodDriveMeta,
  },
  {
    path: "/programs/child-welfare-care",
    Component: AboutChildWelfarePage,
    ...childWelfareMeta,
  },
  {
    path: "/programs/community-support",
    Component: AboutCommunitySupportPage,
    ...communitySupportMeta,
  },
  {
    path: "/programs/healthcare-assistance",
    Component: AboutHealthcareAssistancePage,
    ...healthcareMeta,
  },
  {
    path: "/programs/education-for-all",
    Component: AboutEducationForAllPage,
    ...educationForAllMeta,
  },
  {
    path: "/programs/women-empowerment",
    Component: AboutWomenEmpowermentPage,
    ...womenEmpowermentMeta,
  },
  { path: "/about/vision", Component: AboutVisionPage, ...visionMeta },
  { path: "/blog", Component: BlogRoutePage, ...blogMeta },
  { path: "/blog/:slug", Component: BlogArticlePage, ...articleMeta },
  { path: "/causes/:slug", Component: CauseDetailPage, ...causeMeta },
  { path: "/donate/thank-you", Component: DonationThankYouPage, ...thankYouMeta },
  {
    path: "/privacy-policy-terms",
    Component: PrivacyPolicyTermsPage,
    ...termsMeta,
  },
  {
    path: "/terms-of-use",
    Component: TermsOfUseRoutePage,
    ...termsOfUseMeta,
  },
  {
    path: "/refund-policy",
    Component: RefundPolicyRoutePage,
    ...refundMeta,
  },
  { path: "/contact", Component: ContactRoutePage, ...contactMeta },
  { path: "/site-credits", Component: SiteCreditsRoutePage, ...siteCreditsMeta },
  { path: "*", Component: NotFoundPage, ...notFoundMeta },
];

const legacyRedirects = [
  ["/about/programs", "/programs"],
  ["/about/donate", "/donate"],
  ["/about/get-involved", "/get-involved"],
  ["/about/causes", "/causes"],
];

function canonicalPath(pathname) {
  for (const [from, to] of legacyRedirects) {
    if (pathname === from || pathname.startsWith(`${from}/`)) {
      return `${to}${pathname.slice(from.length)}`;
    }
  }
  return pathname;
}

function LegacyRedirect() {
  const location = useLocation();
  return (
    <Navigate
      to={`${canonicalPath(location.pathname)}${location.search}${location.hash}`}
      replace
    />
  );
}

function AppRoutes() {
  const pages = routes.filter((route) => route.path !== "*");
  const notFound = routes.find((route) => route.path === "*");
  const NotFound = notFound.Component;
  return (
    <Routes>
      {pages.map(({ path, Component }) => (
        <Route key={path} path={path} element={<Component />} />
      ))}
      {legacyRedirects.flatMap(([from]) => [
        <Route key={from} path={from} element={<LegacyRedirect />} />,
        <Route key={`${from}/*`} path={`${from}/*`} element={<LegacyRedirect />} />,
      ])}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function DocumentMeta() {
  const location = useLocation();
  const pathname = canonicalPath(location.pathname);
  const { hash } = location;
  const current = routes.find((route) => {
    if (route.path === "*") return false;
    if (route.path === pathname) return true;
    const pattern = `^${route.path.replace(/:[^/]+/g, "[^/]+")}$`;
    return new RegExp(pattern).test(pathname);
  }) ?? routes.find((route) => route.path === "*");

  useEffect(() => {
    document.title = current.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", current.description);
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ block: "start" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [current, pathname, hash]);

  return null;
}

export default function App() {
  const { pathname } = useLocation();

  if (pathname.startsWith("/admin")) {
    return <AdminApp />;
  }

  return (
    <>
      <DocumentMeta />
      <div className="relative min-h-screen">
        <SiteHeader />
        <div key={pathname} className="page-enter">
          {pathname === "/" ? (
            <AppRoutes />
          ) : (
            <SitePage>
              <AppRoutes />
            </SitePage>
          )}
        </div>
      </div>
      <Footer />
      <DemoCheckoutHost />
    </>
  );
}
