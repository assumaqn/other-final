import { Outlet } from "react-router-dom";
import Header from "../Header";
import SideNavigation from "../SideNavigation";
import {
  MdDashboard,
  MdFileUpload,
  MdOutlineAnalytics,
  MdOutlineAssessment,
  MdOutlineCategory,
  MdOutlineHistory,
  MdOutlineInventory2,
  MdOutlinePeopleAlt,
} from "react-icons/md";
import { IoCalendarOutline } from "react-icons/io5";

const navLinks = [
  {
    href: "/manager/dashboard",
    name: "Dashboard",
    icon: <MdDashboard size={22} />,
  },
  {
    href: "/manager/booking",
    name: "Booking",
    icon: <IoCalendarOutline size={22} />,
  },
  {
    href: "/manager/stock-in",
    name: "Stock In",
    icon: <MdOutlineInventory2 size={22} />,
  },
  {
    href: "/manager/stock-out",
    name: "Stock Out",
    icon: <MdFileUpload size={22} />,
  },
  {
    href: "/manager/categories",
    name: "Categories",
    icon: <MdOutlineCategory size={22} />,
  },
  {
    href: "/manager/analytics",
    name: "Analytics",
    icon: <MdOutlineAnalytics size={22} />,
  },
  {
    href: "/manager/users",
    name: "Users",
    icon: <MdOutlinePeopleAlt size={22} />,
  },
  {
    href: "/manager/reports",
    name: "Reports",
    icon: <MdOutlineAssessment size={22} />,
  },
  {
    href: "/manager/activity-logs",
    name: "Activity Logs",
    icon: <MdOutlineHistory size={22} />,
  },
];

function ManagerLayout() {
  return (
    <div className="grid min-h-screen grid-cols-[12rem_1fr]">
      <SideNavigation navLinks={navLinks} />
      <div className="flex flex-col overflow-y-auto">
        <Header />
        <main className="flex-1 bg-gray-50 p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default ManagerLayout;
