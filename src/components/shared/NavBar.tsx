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
    <header className="w-full flex justify-center pt-6 pb-2 px-4 select-none">
      <div className="w-full max-w-[1400px] lg:w-[90%] xl:w-[85%] 2xl:w-[75%]">
        <nav className="bg-[#ECECF0] rounded-[24px] sm:rounded-full p-1.5 flex items-center overflow-x-auto no-scrollbar shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-white/50">
          <div className="flex items-center gap-1 sm:gap-1.5 md:gap-2 w-full lg:justify-between px-1">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2.5 rounded-full shrink-0 transition-all duration-300
                   ${isActive 
                     ? "bg-white text-black shadow-[0_4px_12px_rgba(0,0,0,0.08)] scale-[1.02]" 
                     : "text-[#717182] hover:text-black hover:bg-white/50"}`
                }
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-5 h-5 flex items-center justify-center">
                    {typeof item.icon === 'string' ? (
                      <img
                        src={item.icon}
                        alt={item.name}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <item.icon className="w-5 h-5" strokeWidth={2.5} />
                    )}
                  </div>
                  <span 
                    className="text-[14px] whitespace-nowrap hidden sm:block"
                    style={{ 
                      fontFamily: "Arimo, sans-serif",
                      fontWeight: "600"
                    }}
                  >
                    {item.name}
                  </span>
                </div>
              </NavLink>
            ))}
          </div>
        </nav>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </header>
  );
};

export default NavBar;
