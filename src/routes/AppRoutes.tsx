import { Route, Routes, Navigate } from "react-router-dom"
import MainLayout from "../layout/MainLayout"
import Logout from "../pages/Profile/Logout"
import OverView from "../pages/Dashboard/OverView"
import Books from "../pages/Books/Books"
import Members from "../pages/Members/Members"
import StaffManagement from "../pages/Staff/StaffManagement"
import IssuedBooks from "../pages/Issued/IssuedBooks"
import BooksRequest from "../pages/Requests/BooksRequest"
import RackWiseManagement from "../pages/Racks/RackWiseManagement"
import Reports from "../pages/Reports/Reports"
import System from "../pages/System/System"
import Messages from "../pages/System/Messages"
import Login from "../pages/Profile/Login"
import Profile from "../pages/Profile/Profile"
import NotificationsPage from "../pages/Notifications/Notifications"
import { FinePayments } from "../pages/Payments/FinePayments"
import { useAuth } from "../contexts/AuthContext"
import Loader from "../components/shared/Loader"

const AppRoutes = () => {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return <Loader text="Loading system..." fullScreen />
  }

  return (
   <>
   <Routes>
      <Route path="/" element={isAuthenticated ? <MainLayout /> : <Navigate to="/login" replace />}>
        <Route index element={<OverView />} />
        <Route path="books" element={<Books />} />
        <Route path="members" element={<Members />} />
        <Route path="staff" element={<StaffManagement />} />
        <Route path="issued" element={<IssuedBooks />} />
        <Route path="requests" element={<BooksRequest />} />
        <Route path="racks" element={<RackWiseManagement />} />
        <Route path="reports" element={<Reports />} />
        <Route path="payments" element={<FinePayments />} />
        <Route path="system" element={<System />} />
        <Route path="messages" element={<Messages />} />
        <Route path="profile" element={<Profile />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="logout" element={<Logout />} />
      </Route>
      <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/" replace />} />
    </Routes>
   </>
  )
}

export default AppRoutes