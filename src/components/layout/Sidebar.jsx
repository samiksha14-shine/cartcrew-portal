import {
  Home,
  LayoutDashboard,
  BarChart3,
  Plus,
  Clock3,
  CheckCircle,
  RefreshCw,
  ClipboardCheck,
  XCircle,
  Phone,
} from "lucide-react";

import role from "../../config/role";

import { NavLink } from "react-router-dom";

import logo from "../../assets/logos/cartcrew-logo.png";

function Sidebar() {

  const isAdmin = role === "admin";

  const menuItems = [
    { name: "Home", path: "/home", icon: Home },

    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },

    ...(isAdmin
      ? [
          {
            name: "User Reports",
            path: "/user-reports",
            icon: BarChart3,
          },
        ]
      : []),

    { name: "New Order", path: "/new-order", icon: Plus },

    {
      name: isAdmin
        ? "Pending For Approval"
        : "Pending Orders",
      path: "/pending-approval",
      icon: Clock3,
    },

    {
      name: "Approved Orders",
      path: "/approved-orders",
      icon: CheckCircle,
    },

    {
      name: "In Process Orders",
      path: "/inprocess-orders",
      icon: RefreshCw,
    },

    {
      name: "Completed Orders",
      path: "/completed-orders",
      icon: ClipboardCheck,
    },

    {
      name: "Cancelled Orders",
      path: "/cancelled-orders",
      icon: XCircle,
    },
  ];

  return (
    <aside className="w-[280px] bg-[#213E74] text-white flex flex-col h-screen">
      <div className="bg-white px-5 py-4">
        <img
          src={logo}
          alt="Cart Crew"
          className="h-12"
        />
      </div>

      <div className="px-6 py-8">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-full bg-slate-300"></div>

          <div>
            <h3 className="font-semibold">
              Tanvi Thakur
            </h3>

            <p className="text-sm text-slate-300">
  {isAdmin ? "Admin" : "Client"}
</p>
          </div>
        </div>
      </div>

      <div
  className={`px-5 overflow-y-auto ${
    isAdmin ? "pb-8" : "flex-1 flex flex-col"
  }`}
>
  <div className="space-y-2">
    {menuItems.map((item) => {
      const Icon = item.icon;

      return (
        <NavLink
          key={item.name}
          to={item.path}
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
              isActive
                ? "bg-white text-[#213E74]"
                : "hover:bg-[#2D4E8A]"
            }`
          }
        >
          <Icon size={20} />
          <span>{item.name}</span>
        </NavLink>
      );
    })}
</div>

{!isAdmin && (
  <div className="mt-8 mb-6 pt-6 border-t border-slate-500">
    <NavLink
      to="/contact-us"
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
          isActive
            ? "bg-white text-[#213E74]"
            : "hover:bg-[#2D4E8A]"
        }`
      }
    >
      <Phone size={20} />
      <span>Contact Us</span>
    </NavLink>
  </div>
)}
      </div>
    </aside>
  );
}

export default Sidebar;