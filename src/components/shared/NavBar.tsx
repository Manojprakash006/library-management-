import { NavLink } from "react-router-dom";
import { Banknote } from "lucide-react";
import overview from "../../assets/navbar/overview.png";
import books from "../../assets/navbar/books.png";
import member from "../../assets/navbar/members.png";
import staff from "../../assets/navbar/staff.png";
import issued from "../../assets/navbar/issued.png";
import requests from "../../assets/navbar/requests.png";
import racks from "../../assets/navbar/racks.png";
import reports from "../../assets/navbar/reports.png";
import system from "../../assets/navbar/system.png";
import { FONTS } from "../../uiconstants/constants";

const navItems = [
  { name: "Overview", path: "/", icon: overview },
  { name: "Books", path: "/books", icon: books },
  { name: "Members", path: "/members", icon: member },
  { name: "Staff", path: "/staff", icon: staff },
  { name: "Issued", path: "/issued", icon: issued },
  { name: "Requests", path: "/requests", icon: requests },
  { name: "Racks", path: "/racks", icon: racks },
  { name: "Reports", path: "/reports", icon: reports },
  { name: "Payments", path: "/payments", icon: Banknote },
  { name: "System", path: "/system", icon: system },
];

const NavBar = () => {
  return (
    <div className="w-full flex justify-center mt-4">
      <div className="w-[98%] sm:w-[95%] lg:w-[90%] xl:w-[77%] px-1 sm:px-2">
        <div className="bg-[#ECECF0] rounded-full shadow p-1.5 sm:p-2 flex items-center justify-start lg:justify-center gap-2 sm:gap-4 md:gap-6 overflow-x-auto scrollbar-hide">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center justify-center gap-1.5 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full
                 shrink-0 text-xs md:text-sm font-medium transition-colors
                 ${isActive ? "bg-white text-black shadow-sm" : "text-gray-700 hover:bg-white/60"}`
              }
            >
              {typeof item.icon === 'string' ? (
                <img
                  src={item.icon}
                  alt={item.name}
                  className="h-4 w-4 md:h-5 md:w-5 shrink-0"
                />
              ) : (
                <item.icon className="h-4 w-4 md:h-5 md:w-5 shrink-0" />
              )}
              <span className="hidden md:inline whitespace-nowrap">{item.name}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NavBar;
