import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../store/store";
import { fetchStaff, fetchStaffStats, removeStaff } from "../../features/Staff/thunks";
import { FONTS } from "../../uiconstants/constants";
import Pagination from "../../components/shared/Pagination";
import { socketService } from "../../services/socketService";
import { Eye, Edit2, Trash2, Users, UserCheck, UserMinus } from "lucide-react";
import Inactivestaff from "../../components/staff/Inactivestaff";
import EditStaffbook from "../../components/staff/Editstaffbook";
import Addstafbook from "../../components/staff/Addstaffbook";
import Viewstaffbook from "../../components/staff/Viewstaffbook";
import DeleteStaffbooks from "../../components/staff/Deletestaffbook";
import toast from "react-hot-toast";
import type { Staff } from "../../types/Types";
import TableSkeleton from "../../components/shared/TableSkeleton";
import IssueBook from "../../components/IssueBook/IssueBook";
import { getTimeAgo } from "../../utils/timeAgo";

const StaffManagement = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { staff, stats, isLoading, total, page, limit, totalPages } = useSelector((state: RootState) => state.staff);

  const [showAddstaffBook, setShowAddBook] = useState(false);
  const [showViewstaffbook, setshowviewbook] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
  const [showInactiveStaff, setShowInactiveStaff] = useState(false);
  const [showEditstaffbook, setshowEditstaffbook] = useState(false);
  const [showDeletestaffbooks, setDeletestaffbook] = useState(false);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [showIssueBook, setShowIssueBook] = useState(false);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      dispatch(fetchStaff({ 
        page: 1, 
        limit, 
        search, 
        status: statusFilter === 'all' ? undefined : statusFilter 
      }));
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [dispatch, search, statusFilter, limit]);

  useEffect(() => {
    const refreshData = () => {
      dispatch(fetchStaff({ 
        page, 
        limit, 
        search, 
        status: statusFilter === 'all' ? undefined : statusFilter 
      }));
      dispatch(fetchStaffStats());
    };

    socketService.on("STAFF_UPDATED", refreshData);
    return () => {
      socketService.off("STAFF_UPDATED", refreshData);
    };
  }, [dispatch, page, limit, search, statusFilter]);

  useEffect(() => {
    if (!stats) {
      dispatch(fetchStaffStats());
    }
  }, [dispatch, stats]);

  useEffect(() => {
    const interval = setInterval(() => {
      dispatch(fetchStaffStats());
    }, 5000);
    return () => clearInterval(interval);
  }, [dispatch]);

  const handlePageChange = (newPage: number) => {
    dispatch(fetchStaff({ 
      page: newPage, 
      limit, 
      search, 
      status: statusFilter === 'all' ? undefined : statusFilter 
    }));
  };

  // const handleDeleteStaff = async (staffMember: Staff) => {
  const handleDeleteStaff = async (staffMember: Staff) => {
    try {
      await dispatch(removeStaff(staffMember._id)).unwrap();
      toast.success("Staff deleted successfully!");
      setDeletestaffbook(false);
    } catch (error) {
      toast.error("Failed to delete staff");
    }
  };

  const totalCount = stats?.totalStaff ?? 0;
  const activeCount = stats?.activeStaff ?? 0;
  const inactiveCount = stats?.inactiveStaff ?? 0;

  const filteredStaff = staff.filter((staffMember) => {
    const isActive = staffMember.status
      ? staffMember.status.toLowerCase() === "active"
      : staffMember.isActive;

    const searchText = search.toLowerCase();

    const matchesSearch =
      staffMember.fullName?.toLowerCase().includes(searchText) ||
      staffMember.name?.toLowerCase().includes(searchText) ||
      staffMember.email?.toLowerCase().includes(searchText) ||
      staffMember.phoneNumber?.includes(searchText) ||
      staffMember.phone?.includes(searchText) ||
      staffMember.staffId?.toLowerCase().includes(searchText) ||
      staffMember._id?.toLowerCase().includes(searchText);

    if (statusFilter === "active" && !isActive) return false;
    if (statusFilter === "inactive" && isActive) return false;

    return matchesSearch;
  });

  return (
    <div className="p-6 min-h-screen bg-white" >
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 style={{ ...FONTS.header }}>Staff Management</h1>
          <p className="text-gray-500">Manage your library staff members</p>
        </div>

        <div className="flex gap-3">
          <button
            className="bg-[#6D5DF6] text-white px-4 py-2 rounded-lg text-sm"
            onClick={() => setShowAddBook(true)}>
            + Add Staff
          </button>

          <button 
            className="bg-black text-white px-4 py-2 rounded-lg text-sm"
            onClick={() => setShowIssueBook(true)}
          >
            + Issue Book
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">

        <div className="bg-[#6366F1] p-4 rounded-xl text-white flex justify-between items-center shadow-lg">
          <div>
            <p className="text-white/80 text-sm">Total Staff</p>
            <h2 className="text-3xl font-bold">{totalCount}</h2>
          </div>
          <Users className="h-10 w-10 text-white/40" />
        </div>

        <div className="bg-[#22C55E] p-4 rounded-xl text-white flex justify-between items-center shadow-lg">
          <div>
            <p className="text-white/80 text-sm">Active Staff</p>
            <h2 className="text-3xl font-bold">{activeCount}</h2>
          </div>
          <UserCheck className="h-10 w-10 text-white/40" />
        </div>

        <div className="bg-[#EF4444] p-4 rounded-xl text-white flex justify-between items-center shadow-lg">
          <div>
            <p className="text-white/80 text-sm">Inactive Staff</p>
            <h2 className="text-3xl font-bold">{inactiveCount}</h2>
          </div>
          <UserMinus className="h-10 w-10 text-white/40" />
        </div>

      </div>
      <div className="p-4 rounded-xl mb-4 border border-gray-200">

        <div className="flex items-center gap-2 mb-3">
          <p className="font-semibold">Search</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          <input
            type="text"
            placeholder="Search by name, ID, email, or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-200 bg-gray-100 p-2 rounded-lg outline-none"
          />
        </div>
      </div>
      <div className="flex gap-3 mb-4 bg-gray-100 px-4 py-2 rounded-full w-fit">
        <button 
          className={`${statusFilter === "all" ? "bg-white shadow-sm" : ""} px-3 py-1 rounded-full text-sm transition-all`}
          onClick={() => setStatusFilter("all")}
        >
          All Staff ({totalCount})
        </button>
        <button 
          className={`${statusFilter === "active" ? "bg-white shadow-sm" : ""} px-3 py-1 rounded-full text-sm transition-all`}
          onClick={() => setStatusFilter("active")}
        >
          Active ({activeCount})
        </button>
        <button 
          className={`${statusFilter === "inactive" ? "bg-white shadow-sm" : ""} px-3 py-1 rounded-full text-sm transition-all`}
          onClick={() => setStatusFilter("inactive")}
        >
          Inactive ({inactiveCount})
        </button>
      </div>
      <div className="bg-white rounded-xl overflow-x-auto border border-gray-100">

        <table className="w-full text-sm">
          <thead className="text-gray-500">
            <tr>
              <th className="p-3 text-left">Staff ID</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Phone</th>
              <th className="p-3 text-left">Shift</th>
              <th className="p-3 text-left">Join Date</th>
              <th className="p-3 text-left">Last Active</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {(isLoading && filteredStaff.length === 0) ? (
              <TableSkeleton rows={8} columns={9} />
            ) : (

              <>
                {filteredStaff.map((staffMember) => {
                  const displayName = staffMember.fullName || staffMember.name || 'Unknown';
                  const initials = displayName?.split(' ').map((n: string) => n[0]).join('').toUpperCase() || '?';
                  const joinDate = staffMember.joinDate || staffMember.createdAt;
                  const isActive = staffMember.status 
                    ? staffMember.status.toLowerCase() === 'active'
                    : staffMember.isActive;

                  return (
                    <tr key={staffMember._id} className="hover:bg-gray-50 transition-colors">
                      <td className="p-3">{staffMember.staffId || staffMember._id}</td>

                      <td className="p-3 flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full bg-purple-500 text-white flex items-center justify-center text-sm">
                          {initials}
                        </div>
                        {displayName}
                      </td>

                      <td className="p-3 text-gray-500">{staffMember.email}</td>
                      <td className="p-3 text-gray-500">{staffMember.phoneNumber || staffMember.phone || '-'}</td>

                      <td className="p-3">
                        <span className="border border-gray-300 px-2 py-1 rounded-full text-xs text-gray-500">
                          {staffMember.shift || '-'}
                        </span>
                      </td>

                      <td className="p-3 text-gray-500">{joinDate ? new Date(joinDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '-'}</td>

                      <td className="p-3 text-gray-500">
                        {staffMember.lastActive ? new Date(staffMember.lastActive).toLocaleString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        }) : '-'}
                      </td>

                      <td className="p-3">
                        <span className={`px-2 py-1 rounded-full text-xs ${isActive ? 'bg-green-500 text-white' : 'bg-gray-500 text-white'}`}>
                          {isActive ? 'Active' : `Inactive • ${getTimeAgo(staffMember.lastActive)}`}
                        </span>
                      </td>

                      <td className="p-3">
                        <div className="flex gap-3">
                          <button
                            className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-100 text-gray-600 transition-colors"
                            onClick={() => {
                              setSelectedStaff(staffMember);
                              if (!isActive) {
                                setShowInactiveStaff(true);
                              } else {
                                setshowviewbook(true);
                              }
                            }}
                            title="View staff"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-100 text-gray-600 transition-colors"
                            onClick={() => {
                              setSelectedStaff(staffMember);
                              setshowEditstaffbook(true);
                            }}
                            title="Edit staff"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-100 text-red-600 transition-colors"
                            onClick={() => {
                              setSelectedStaff(staffMember);
                              setDeletestaffbook(true);
                            }}
                            title="Delete staff"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {!isLoading && filteredStaff.length === 0 && (
                  <tr>
                    <td colSpan={9} className="px-6 py-8 text-center text-gray-500">
                      No staff members found
                    </td>
                  </tr>
                )}
              </>
            )}
          </tbody>
        </table>
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          totalEntries={total}
          limit={limit}
        />
      </div>
      {showAddstaffBook && (
        <Addstafbook onClose={() => setShowAddBook(false)} />
      )}

      {showViewstaffbook && selectedStaff && (
        <Viewstaffbook
          staff={selectedStaff}
          onClose={() => setshowviewbook(false)}
        />
      )}

      {showInactiveStaff && selectedStaff && (
        <Inactivestaff
          staff={selectedStaff}
          onClose={() => setShowInactiveStaff(false)}
        />
      )}

      {showEditstaffbook && selectedStaff && (
        <EditStaffbook
          staff={selectedStaff}
          onClose={() => setshowEditstaffbook(false)}
        />
      )}

      {showDeletestaffbooks && selectedStaff && (
        <DeleteStaffbooks
          staff={selectedStaff}
          onClose={() => setDeletestaffbook(false)}
          onDeleteStaff={handleDeleteStaff}
        />
      )}

      {showIssueBook && (
        <IssueBook onClose={() => setShowIssueBook(false)} />
      )}

    </div>
  );
};

export default StaffManagement;
