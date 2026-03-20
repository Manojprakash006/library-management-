import NavBar from "../components/shared/NavBar";
import { FONTS, GRADIENTS } from "../uiconstants/constants";
import dash from "../assets/Admin icon.png";
import logout from "../assets/logout.png";
import users from "../assets/users.png";
import { Link, Outlet, useNavigate } from "react-router-dom";
import Cards from "../components/Cards/Cards";
import { Bell } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../store/store";
import { fetchMemberNotifications } from "../features/Notifications/thunks";
import { useEffect } from "react";
const LogoutButton = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/logout");
  };

  return (
    <button
      onClick={handleLogout}
      className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg text-white hover:bg-white/30 transition"
    >
      <img src={logout} alt="Logout" className="h-4 w-4" />
      <span className="text-sm">Logout</span>
    </button>
  );
};

const ProfileButton = () => {
  return (
    <Link
      to="/profile"
      className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg text-white hover:bg-white/30 transition"
    >
      <img src={users} alt="Profile" className="h-4 w-4 invert brightness-0" />
      <span className="text-sm">Profile</span>
    </Link>
  );
};

const NotificationsButton = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { unreadCount } = useSelector((state: RootState) => state.notifications);

  useEffect(() => {
    dispatch(fetchMemberNotifications());
  }, [dispatch]);

  return (
    <Link
      to="/notifications"
      className="relative flex items-center justify-center bg-white/20 p-2 rounded-lg text-white hover:bg-white/30 transition mr-1"
      title="Notifications"
    >
      <Bell className="w-5 h-5" />
      {unreadCount > 0 && (
        <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-sm ring-2 ring-transparent">
          {unreadCount > 99 ? '99+' : unreadCount}
        </span>
      )}
    </Link>
  );
};

const MainLayout = () => {
  return (
    <>
      <div className="sticky top-0 z-50 bg-white">
        <div
          style={{ ...FONTS.header, background: GRADIENTS.primary }}
          className="flex items-center justify-between px-8 py-6 scrollbar-hide"
        >
          <div className="flex items-center gap-4">
            <div className="bg-white/20 h-14 w-14 rounded-xl flex items-center justify-center">
              <img src={dash} alt="Dashboard" className="h-7 w-7" />
            </div>

            <div>
              <h1 className="text-white text-xl font-semibold">
                Admin Dashboard
              </h1>
              <p className="text-white/80 text-sm">
                Complete Library Management System
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <NotificationsButton />
            <ProfileButton />
            <LogoutButton />
          </div>
        </div>
      </div>

        <Cards/>
        <NavBar />
      <div className="ml-3 mt-4">
        <Outlet />
      </div>
    </>
  );
};

export default MainLayout;
