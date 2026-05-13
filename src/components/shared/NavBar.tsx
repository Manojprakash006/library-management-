import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Book,
  Users,
  UserCog,
  MessageSquare,
  ClipboardList,
  Send,
  Grid,
  FileBarChart,
  Settings,
  Banknote
} from "lucide-react";


const navItems = [
  { name: "Overview", path: "/", icon: LayoutDashboard },
  { name: "Books", path: "/books", icon: Book },
  { name: "Members", path: "/members", icon: Users },
  { name: "Staff", path: "/staff", icon: UserCog },
  { name: "Issued", path: "/issued", icon: ClipboardList },
  { name: "Requests", path: "/requests", icon: Send },
  { name: "Racks", path: "/racks", icon: Grid },
  { name: "Reports", path: "/reports", icon: FileBarChart },
  { name: "Payments", path: "/payments", icon: Banknote },
  { name: "Messages", path: "/messages", icon: MessageSquare },
  { name: "System", path: "/system", icon: Settings },
];

const NavBar = () => {
  return (
    <header className="w-full flex justify-center pt-3 pb-3 px-4 select-none">
      <div className="w-full max-w-[1400px] lg:w-[90%] xl:w-[85%] 2xl:w-[75%]">
        <nav className="bg-[#ECECF0] rounded-[24px] sm:rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-white/50 overflow-hidden">
          <div className="overflow-x-auto light-scrollbar px-1.5 py-1.5">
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
                      <item.icon className="w-5 h-5" strokeWidth={2.5} />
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
          </div>
        </nav>
      </div>

      <style>{`
        .light-scrollbar::-webkit-scrollbar {
          height: 3px;
        }
        .light-scrollbar::-webkit-scrollbar-track {
          background: transparent;
          margin: 0 40px;
        }
        .light-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.05);
          border-radius: 10px;
        }
        .light-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 0, 0, 0.12);
        }
        .light-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: rgba(0, 0, 0, 0.05) transparent;
        }
      `}</style>
    </header>
  );
};

export default NavBar;
