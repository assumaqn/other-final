import { Outlet } from "react-router";
import SideNavigation from "../SideNavigation";
import Header from "../Header";
import { MdDashboard, MdFileUpload, MdOutlineInventory2 } from "react-icons/md";
import { IoCalendarOutline } from "react-icons/io5";

const navLinks = [
  {
    href: "/staff/dashboard",
    name: "Dashboard",
    icon: <MdDashboard />,
  },
  {
    href: "/staff/booking",
    name: "Booking",
    icon: <IoCalendarOutline />,
  },
  {
    href: "/staff/stock-in",
    name: "Stock In",
    icon: <MdOutlineInventory2 />,
  },
  {
    href: "/staff/stock-out",
    name: "Stock Out",
    icon: <MdFileUpload />,
  },
];

function AdminLayout() {
  return (
    <div className="grid min-h-screen grid-cols-[12rem_1fr]">
      <SideNavigation navLinks={navLinks} />
      <div className="flex flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto bg-gray-50 p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
