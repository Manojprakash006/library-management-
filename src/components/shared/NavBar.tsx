import { NavLink } from "react-router-dom";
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
  { name: "System", path: "/system", icon: system },
];

const NavBar = () => {
  return (
    <div className="w-full flex justify-center">

<div className="w-[77%] px-2 mt-4 relative">
  {/* Scroll Container */}
  <div className="bg-[#ECECF0] rounded-full shadow px-2 py-2 flex items-center gap-2 overflow-x-auto scrollbar-hide">
    {navItems.map((item) => (
      <NavLink
        key={item.name}
        to={item.path}
        end={item.path === "/"}
        className={({ isActive }) =>
          `flex items-center justify-center md:justify-start gap-2 px-3 md:px-4 py-2 rounded-full
           min-w-11 md:min-w-fit text-xs md:text-sm font-medium transition
           ${isActive ? "bg-white text-black shadow" : "text-black"}`
        }
      >
        <img
          src={item.icon}
          alt={item.name}
          className="h-5 w-5 shrink-0"
        />
        <span className="hidden md:inline">{item.name}</span>
      </NavLink>
    ))}
  </div>

  {/* Right fade shadow */}
  <div className="pointer-events-none absolute right-2 top-0 h-full w-8 bg-linear-to-l from-[#7878bb] to-transparent rounded-r-full" />
</div>

    </div>
  );
};

export default NavBar;
