//* ------------------ICONS------------------
import dashboardLogo from "/images/dashboard-logo/dashboard.svg";
import userLogo from "../../public/images/dashboard-logo/users.svg";
import earningLogo from "../../public/images/dashboard-logo/earning.svg";
import placeLogo from "../../public/images/dashboard-logo/place.svg";
import eventLogo from "../../public/images/dashboard-logo/event.svg";
import adsLogo from "../../public/images/dashboard-logo/adsManagement.svg";
import reviewLogo from "../../public/images/dashboard-logo/feedback.svg";
import reportLogo from "../../public/images/dashboard-logo/report.svg";
import profileLogo from "../../public/images/dashboard-logo/profile.svg";

//* ------------------IMPORT COMPONENTS------------------
import AdminDashboard from "../pages/Admin/AdminDashboard";
import AdminAllUsers from "../pages/Admin/AdminAllUsers";
import AdminAllTransaction from "../pages/Admin/AdminAllTransaction";
import AdminAllReview from "../pages/Admin/AdminAllReview";
import AdminAllReports from "../pages/Admin/AdminAllReports";
import AdminAllPlaces from "../pages/Admin/AdminAllPlaces";
import AdminAllEvents from "../pages/Admin/AdminAllEvents";
import AdminAdsManagement from "../pages/Admin/AdminAdsManagement";
import Profile from "../pages/Common/settings/Profile";
import PrivacyPolicy from "../pages/Common/settings/PrivacyPolicy";
import TermsOfService from "../pages/Common/settings/TermsOfService";
import FAQSection from "../pages/Common/settings/FAQ";
import Notifications from "../pages/Common/Notifications";

export const adminPaths = [
  {
    path: "dashboard",
    element: <AdminDashboard />,
    key: "dashboard",
    name: "Dashboard",
    icon: dashboardLogo,
  },
  {
    path: "notifications",
    element: <Notifications />,
    key: "notifications",
  },
  {
    path: "users",
    element: <AdminAllUsers />,
    key: "users",
    name: "Users",
    icon: userLogo,
  },
  {
    path: "earning",
    element: <AdminAllTransaction />,
    key: "earning",
    name: "Earning",
    icon: earningLogo,
  },
  {
    path: "places",
    element: <AdminAllPlaces />,
    key: "places",
    name: "Places",
    icon: placeLogo,
  },
  {
    path: "events",
    element: <AdminAllEvents />,
    key: "events",
    name: "Events",
    icon: eventLogo,
  },
  {
    path: "ads-management",
    element: <AdminAdsManagement />,
    key: "ads-management",
    name: "Ads Management",
    icon: adsLogo,
  },
  {
    path: "reports",
    element: <AdminAllReports />,
    key: "reports",
    name: "Reports",
    icon: reportLogo,
  },
  {
    path: "feedback",
    element: <AdminAllReview />,
    key: "feedback",
    name: "Feedback",
    icon: reviewLogo,
  },

  {
    key: "documentation",
    name: "Documentation",
    icon: dashboardLogo,
    children: [
      {
        key: "faq",
        path: "setting/faq",
        name: "FAQ",
        icon: <span>&#8226;</span>,
        element: <FAQSection />,
      },
      {
        key: "privacy-policy",
        path: "setting/privacy-policy",
        name: "Privacy Policy",
        icon: <span>&#8226;</span>,
        element: <PrivacyPolicy />,
      },
      {
        key: "terms-of-service",
        path: "setting/terms-of-service",
        name: "Terms of Service",
        icon: <span>&#8226;</span>,
        element: <TermsOfService />,
      },
    ],
  },
  {
    path: "profile-settings",
    element: <Profile />,
    key: "profile-settings",
    name: "Profile Settings",
    icon: profileLogo,
  },
];
