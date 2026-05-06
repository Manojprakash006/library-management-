import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../store/store";
import { fetchMembers, removeMember, setPagination } from "../../store/slices/membersSlice";
import ViewMemberModal from "../../components/members/ViewMember";
import type { Member } from "../../types/Types";
import { Eye, Edit2, Trash2 } from "lucide-react";
import AddNewMemberModal from "../../components/Dashboard/QuickAction/AddNewMember";
import EditMember from "../../components/members/EditMember";
import DeleteMemberModal from "../../components/members/DeleteMember";
import toast from "react-hot-toast";
import Loader from "../../components/shared/Loader";
import TableSkeleton from "../../components/shared/TableSkeleton";
import IssueBook from "../../components/IssueBook/IssueBook";

import Pagination from "../../components/shared/Pagination";
import { socketService } from "../../services/socketService";

const Members = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { members, isLoading, total, page, limit, totalPages } = useSelector((state: RootState) => state.members);

  const [search, setSearch] = useState("");
  const [viewMember, setViewMember] = useState<Member | null>(null);
  const [editMember, setEditMember] = useState<Member | null>(null);
  const [showAddMember, setShowAddMember] = useState(false);
  const [deleteModal, setDeleteModal] = useState<Member | null>(null);
  const [showIssueBook, setShowIssueBook] = useState(false);

  const [hasFetched, setHasFetched] = useState(false);

  // Debounced search effect
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      dispatch(fetchMembers({ page: 1, limit, search }));
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [dispatch, search, limit]);

  useEffect(() => {
    const refreshData = () => {
      dispatch(fetchMembers({ page, limit, search }));
    };

    socketService.on("MEMBERS_UPDATED", refreshData);
    return () => {
      socketService.off("MEMBERS_UPDATED", refreshData);
    };
  }, [dispatch, page, limit, search]);

  const handlePageChange = (newPage: number) => {
    dispatch(fetchMembers({ page: newPage, limit, search }));
  };

  const handleDeleteMember = async (member: Member) => {
    try {
      await dispatch(removeMember(member._id)).unwrap();
      toast.success("Member deleted successfully!");
      setDeleteModal(null);
    } catch (error) {
      toast.error("Failed to delete member");
    }
  };

  const filteredMembers = members.filter((member) => {
    const query = search.trim().toLowerCase();

    if (!query) return true;

    return (
      member.name?.toLowerCase().includes(query) ||
      member.email?.toLowerCase().includes(query) ||
      member.memberId?.toLowerCase().includes(query) ||
      member.phoneNumber?.toLowerCase().includes(query)
    );
  });
  console.log(filteredMembers)

  return (
    <div className="p-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
        <input
          type="text"
          placeholder="Search members by name, email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-96 rounded-lg bg-gray-100 px-4 py-2 text-sm outline-none"
        />
        <div className="flex gap-3">
          <button
            className="bg-[#4F39F6] text-white px-4 py-2 rounded-lg text-sm"
            onClick={() => {
              setShowAddMember(true);
            }}
          >
            + Add Member
          </button>
          <button 
            className="bg-[#0A0A0A] text-white px-4 py-2 rounded-lg text-sm"
            onClick={() => setShowIssueBook(true)}
          >
            + Issue Book
          </button>
        </div>
        {showAddMember && (
          <AddNewMemberModal onClose={() => setShowAddMember(false)} />
        )}
      </div>

      <div className="bg-white rounded-xl overflow-x-auto border border-gray-100">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
            <tr>
              <th className="px-6 py-4 text-left">Member ID</th>
              <th className="px-6 py-4 text-left">Name</th>
              <th className="px-6 py-4 text-left">Email</th>
              <th className="px-6 py-4 text-left">Phone</th>
              <th className="px-6 py-4 text-left">Active Issues</th>
              <th className="px-6 py-4 text-left">Joined</th>
              <th className="px-6 py-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {(isLoading && filteredMembers.length === 0) ? (
              <TableSkeleton rows={8} columns={7} />
            ) : (
              <>
                {filteredMembers.map((member) => {

                const activeCount = member.currentlyBorrowed ?? member.booksHeld ?? 0;
                const joinedDate = member.membershipDate || member.createdAt;

                return (
                  <tr key={member._id}>
                    <td className="px-6 py-4 text-[#0A0A0A]">{member.memberId || member._id}</td>
                    <td className="px-6 py-4 font-semibold text-[#0A0A0A]">{member.name}</td>
                    <td className="px-6 py-4 text-gray-500">{member.email}</td>
                    <td className="px-6 py-4 text-gray-500">{member.phoneNumber || member.phone || '-'}</td>
                    <td className="px-6 py-4">
                      {activeCount > 0 ? (
                        <span className="bg-[#FFF7ED] text-orange-600 text-xs px-5 py-1 rounded">
                          {activeCount}
                        </span>
                      ) : (
                        <span className="bg-[#F0FDF4] text-green-600 text-xs px-3 py-1 rounded-full">
                          None
                        </span>
                      )}
                    </td>
                    
                    <td className="px-6 py-4 text-gray-500">
                      {joinedDate ? new Date(joinedDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '-'}
                    </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            className="p-2 rounded-lg border border-[#0000001A] hover:bg-gray-50 text-gray-600"
                            onClick={() => setViewMember(member)}
                            title="View member"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            className="p-2 border border-[#0000001A] rounded-lg hover:bg-gray-50 text-gray-600"
                            onClick={() => setEditMember(member)}
                            title="Edit member"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            className="p-2 border border-[#0000001A] rounded-lg hover:bg-gray-50 text-red-600"
                            onClick={() => setDeleteModal(member)}
                            title="Delete member"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                  </tr>
                );
                })}
                {!isLoading && filteredMembers.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                      No members found
                    </td>
                  </tr>
                )}
              </>
            )}
          </tbody>
        </table>
        {!isLoading && (
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            totalEntries={total}
            limit={limit}
          />
        )}
      </div>

      {viewMember && (
        <ViewMemberModal
          member={viewMember}
          onClose={() => setViewMember(null)}
          finePerDay={5}
        />
      )}
      {editMember && (
        <EditMember
          member={editMember}
          onClose={() => setEditMember(null)}
        />
      )}
      {deleteModal && (
        <DeleteMemberModal
          member={deleteModal}
          onClose={() => setDeleteModal(null)}
          onDeleteMember={handleDeleteMember}
        />
      )}
      {showIssueBook && (
        <IssueBook onClose={() => setShowIssueBook(false)} />
      )}
    </div>
  );
};

export default Members;