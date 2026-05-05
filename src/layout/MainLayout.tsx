import NavBar from "../components/shared/NavBar";
import { FONTS, GRADIENTS } from "../uiconstants/constants";
import { LayoutDashboard, User } from "lucide-react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import Cards from "../components/Cards/Cards";
import { Bell, LogOut } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../store/store";
import { fetchMemberNotifications } from "../features/Notifications/thunks";
import { useEffect, useState } from "react";
import { fetchStatCards } from "../store/slices/dashboardSlice";
import toast from "react-hot-toast";
import { useAuth } from "../contexts/AuthContext";
import { socketService } from "../services/socketService";
import { addNotification, setUnreadCount } from "../store/slices/notificationsSlice";
import { fetchBooks, fetchCategories } from "../features/Books/thunks";
import { fetchRacks } from "../features/Racks/thunks";
import { fetchAllRequests } from "../features/Requests/thunks";
import { fetchAllSystemFines } from "../features/Payments/thunks";
import { fetchAllIssues } from "../features/IssuedBooks/thunks";
import { registerPushNotifications } from "../services/pushService";

const LogoutButton = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [showConfirm, setShowConfirm] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully!");
    setShowConfirm(false);
    navigate("/login");
  };

  return (
    <>
      <button
        onClick={() => setShowConfirm(true)}
        className="flex items-center gap-2 bg-white/20 px-3 sm:px-4 py-2 rounded-lg text-white hover:bg-white/30 transition"
      >
        <LogOut className="h-4 w-4" />
        <span className="text-xs sm:text-sm hidden sm:inline">Logout</span>
      </button>

      {showConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 overflow-y-auto overflow-x-hidden p-4">
          <div className="relative bg-white rounded-xl shadow-lg w-full max-w-sm p-6 animate-in fade-in zoom-in duration-200">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Confirm Logout</h3>
            <p className="text-sm text-gray-600 mb-6">Are you sure you want to log out of the Admin?</p>
            <div className="flex justify-end gap-3 font-sans">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const ProfileButton = () => {
  return (
    <Link
      to="/profile"
      className="flex items-center gap-2 bg-white/20 px-3 sm:px-4 py-2 rounded-lg text-white hover:bg-white/30 transition"
    >
      <User className="h-4 w-4" />
      <span className="text-xs sm:text-sm hidden sm:inline">Profile</span>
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
      className="relative flex items-center justify-center bg-white/20 p-2 sm:px-3 sm:py-2 rounded-lg text-white hover:bg-white/30 transition sm:mr-1"
      title="Notifications"
    >
      <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
      {unreadCount > 0 && (
        <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-sm ring-2 ring-transparent">
          {unreadCount > 99 ? '99+' : unreadCount}
        </span>
      )}
    </Link>
  );
};

import { fetchLibraryInfo, setLibraryInfo } from "../store/slices/contactSlice";
import { fetchProfile } from "../features/Profile/thunks";

const MainLayout = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { libraryInfo } = useSelector((state: RootState) => state.contact);
  const { profile } = useSelector((state: RootState) => state.profile);

  const adminName = profile?.name || profile?.admin?.name || profile?.data?.name || "Admin";

  useEffect(() => {
    dispatch(fetchLibraryInfo());
    dispatch(fetchProfile());
    if ("Notification" in window) {
      Notification.requestPermission().then(permission => {
        if (permission === "granted") {
          registerPushNotifications();
        }
      });
    }
    socketService.connect();

    socketService.on('newNotification', (notification) => {
      dispatch(addNotification(notification));
      if (notification.message) {
        toast.success(notification.message, { id: notification.message });
      }
      
      // Browser Desktop Notification
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification(notification.title || "Library Update", {
          body: notification.message,
          icon: "/favicon.ico"
        });
      }
    });

    socketService.on('unreadCount', (count) => {
      dispatch(setUnreadCount(count));
    });

    socketService.on('BOOKS_UPDATED', () => {
      dispatch(fetchBooks({ page: 1, limit: 1000 }));
      dispatch(fetchCategories());
      dispatch(fetchRacks());
      dispatch(fetchStatCards());
    });

    socketService.on('ISSUES_UPDATED', () => {
      dispatch(fetchAllIssues({ page: 1, limit: 10 }));
      dispatch(fetchStatCards());
    });

    socketService.on('REQUESTS_UPDATED', () => {
      dispatch(fetchAllRequests({ page: 1, limit: 10 }));
      dispatch(fetchStatCards());
    });

    socketService.on('MEMBERS_UPDATED', () => {
      dispatch(fetchStatCards());
    });

    socketService.on('FINES_UPDATED', () => {
      dispatch(fetchAllSystemFines({ page: 1, limit: 10 }));
      dispatch(fetchStatCards());
    });

    socketService.on('DATA_UPDATED', (payload) => {
      dispatch(fetchStatCards());
    });

    socketService.on('library_info_updated', (updatedConfig) => {
      dispatch(setLibraryInfo(updatedConfig));
    });

    return () => {
    };
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
<div className="fixed top-0 left-0 right-0 z-40 bg-white shadow-md"> 
          <div
          style={{ ...FONTS.header, background: GRADIENTS.primary }}
          className="flex flex-col gap-4 sm:flex-row sm:items-center justify-between px-4 sm:px-8 py-4 sm:py-6 scrollbar-hide"
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="bg-white/20 h-10 w-10 sm:h-14 sm:w-14 rounded-xl flex items-center justify-center shrink-0">
               <LayoutDashboard className="h-5 w-5 sm:h-7 sm:w-7 text-white" />
            </div>

            <div>
              <h1 className="text-white text-xl sm:text-2xl font-bold">
                {libraryInfo?.libraryName || "Admin Dashboard"}
              </h1>
              <p className="text-white/90 text-sm sm:text-base font-semibold mt-1">
                Welcome, {adminName}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 self-end sm:self-auto">
            <NotificationsButton />
            <ProfileButton />
            <LogoutButton />
          </div>
        </div>
        <NavBar />
      </div>
      <div className="mt-55 sm:mt-50 md:mt-45 lg:mt-42.5 flex-1 pt-4">
        <Cards />
        <div className="px-2 sm:px-4 md:ml-3 mt-4 pb-10">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
