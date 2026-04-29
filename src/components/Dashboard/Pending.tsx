import { useState, useEffect, useRef, useMemo } from "react";

import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../../store/store";
import { fetchPendingRequests } from "../../store/slices/dashboardSlice";
import { fetchBooks } from "../../store/slices/booksSlice";
import { fetchMembers } from "../../store/slices/membersSlice";

import pendingIcon from "../../assets/Admin icon.png";
import bookk from "../../assets/open book.png";
// import users from "../../assets/users.png";
import view from "../../assets/login/view.png";
import accept from "../../assets/accept.png"
import reject from "../../assets/reject.png"
import booksIcon from "../../assets/books.png"
import edit from "../../assets/edit.png"
import location from "../../assets/location.png"
import Editmember from "./QuickAction/Editmember";
import { FONTS } from '../../uiconstants/constants';
import ViewMemberModal from "../../components/members/ViewMember";
import Pendingbook from "../request/Pendingbook";
import ApproveBookRequest from "../../components/Dashboard/QuickAction/Approverequest";
import DeclineRentalRequest from "./QuickAction/Rejectbook";


// const filters = [
//   { id: 1, label: "By Request", icon: bookk },
//   { id: 2, label: "By Member", icon: users },
// ];

export const Pending = () => {
  const [activeFilter, setActiveFilter] = useState<number>(2);
  const [selectedMember, setSelectedMember] = useState<any>(null);
  const [viewMember, setViewMember] = useState<any | null>(null);
  const [showApproveBookRequest, setApproveBookRequest] = useState<any | null>(null);
  const [selectedApproveRequest, setSelectedApproveRequest] = useState<any>(null);
  const [showDeclineRentalRequest, setDeclineRentalRequest] = useState<any | null>(null);
  const [selectedRejectRequest, setSelectedRejectRequest] = useState<any>(null);
  const [showEditmember, setEditmember] = useState(false);
  const [showPendingbook, setshowPendingbook] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<any>(null);

  const dispatch = useDispatch<AppDispatch>();
  const { pendingRequests, isLoading } = useSelector((state: RootState) => state.dashboard);
  const { books, isLoading: isLoadingBooks } = useSelector((state: RootState) => state.books);
  const { members, isLoading: isLoadingMembers } = useSelector((state: RootState) => state.members);

  // Create lookup maps
  const booksMap = useMemo(() => {
    const map: Record<string, any> = {};
    books?.forEach((b: any) => { map[b._id] = b; });
    return map;
  }, [books]);

  const membersMap = useMemo(() => {
    const map: Record<string, any> = {};
    members?.forEach((m: any) => { map[m._id] = m; });
    return map;
  }, [members]);

  // Safe date formatter
  const formatDate = (dateStr?: string) => {
    if (!dateStr) return 'Unknown';
    try {
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) return 'Unknown';
      return date.toLocaleDateString();
    } catch {
      return 'Unknown';
    }
  };


  useEffect(() => {
    if (!pendingRequests) {
      dispatch(fetchPendingRequests());
    }
    if (!books || books.length === 0) {
      dispatch(fetchBooks({ page: 1, limit: 1000 }));
    }
    if (!members || members.length === 0) {
      dispatch(fetchMembers({ page: 1, limit: 1000 }));
    }
  }, [dispatch, pendingRequests]);

  const pendingRequestsList = [...(pendingRequests || [])].sort((a: any, b: any) => {
    const dateA = new Date(a.requestDate || a.createdAt || 0).getTime();
    const dateB = new Date(b.requestDate || b.createdAt || 0).getTime();
    return dateB - dateA;
  });

  // Transform flat list of requests into grouped by member structure
  const groupedByMember = pendingRequestsList.reduce((acc: any, request: any) => {
    const memberId = request?.member?._id || request?.memberId;
    // Look up member from membersMap
    const memberData = typeof memberId === 'string' ? membersMap[memberId] : null;
    if (!acc[memberId]) {
      acc[memberId] = {
        _id: memberId,
        id: memberId,
        name: memberData?.name || request?.member?.name || 'Unknown',
        email: memberData?.email || request?.member?.email || 'No email',
        phone: request?.member?.phone || memberData?.phone || memberData?.mobile || memberData?.contact || '-',
        address: request?.member?.address || memberData?.address || '-',
        memberId: memberData?.memberId || request?.member?.memberId || memberId,
        memberSince: formatDate(memberData?.memberSince || request?.member?.memberSince),
        rawMemberSince: memberData?.memberSince || request?.member?.memberSince,
        oldestRequest: formatDate(request?.requestDate),
        currentlyBorrowed: request?.currentlyBorrowed || 0,
        totalBorrowingHistory: request?.totalHistory || 0,
        requests: 0,
        activeIssues: request?.activeBookIds?.length || 0,
        books: []
      };
    }
    acc[memberId].requests += 1;
    // Look up book from booksMap
    const bookId = request?.book?._id || request?.bookId;
    const bookData = typeof bookId === 'string' ? booksMap[bookId] : null;
    acc[memberId].books.push({
      _id: request?._id,
      id: request?._id,
      title: bookData?.title || request?.book?.title || 'Unknown Title',
      author: bookData?.author || request?.book?.author || 'Unknown',
      category: bookData?.category || request?.book?.category || '-',
      rack: bookData?.location || bookData?.rackNumber || request?.book?.location || 'Unknown',
      requestedAgo: formatDate(request?.requestDate),
      rawRequestDate: request?.requestDate,
      status: request?.status || 'Pending',
      bookStatus: request?.book?.status || bookData?.status || 'Unknown',
      requestId: request?.requestId
    });
    return acc;
  }, {});

  const groupedUsers = Object.values(groupedByMember);
  const totalRequests = pendingRequestsList.length;

  return (
    <div className="w-full rounded-xl border border-[#FFF085] bg-white p-4">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <img src={pendingIcon} alt="" className="h-5 w-5" />
          <p style={{ ...FONTS.model.subheader }}>Pending Requests ({totalRequests})</p>
        </div>
        {/* <div className="inline-flex rounded-full bg-gray-100 p-1">
      {filters.map((filter) => {
        const isActive = activeFilter === filter.id;
        return (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(filter.id)}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium transition-all
              ${
                isActive
                  ? "bg-black text-white shadow"
                  : "text-gray-600 hover:text-gray-900" }`}>
            <img
              src={filter.icon}
              alt=""
              className={`h-4 w-4 ${
                isActive ? "invert" : "opacity-70" }`}/>
            {filter.label}
          </button>
        );
      })}
    </div> */}
      </div>
      <div className="flex flex-col gap-4 max-h-[500px] overflow-y-auto pr-1">
        {(isLoading && pendingRequests === null) && (
          <div className="space-y-6">
            {[1, 2].map((i) => (
              <div key={i} className="rounded-lg border border-gray-100 bg-[#FAF5FF]/30 p-4 shadow-sm animate-pulse">
                <div className="flex gap-3 mb-6">
                  <div className="h-12 w-12 shrink-0 rounded-full bg-purple-100"></div>
                  <div className="flex-1 space-y-3">
                    <div className="flex justify-between items-start">
                      <div className="h-5 w-40 bg-purple-100 rounded"></div>
                      <div className="flex gap-2">
                        <div className="h-5 w-20 bg-purple-50 rounded-md"></div>
                        <div className="h-5 w-20 bg-purple-50 rounded-md"></div>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="h-3 w-32 bg-purple-50 rounded"></div>
                      <div className="h-3 w-24 bg-purple-50 rounded"></div>
                    </div>
                    <div className="space-y-2">
                      <div className="h-3 w-48 bg-purple-50 rounded"></div>
                      <div className="h-3 w-56 bg-purple-50 rounded"></div>
                    </div>
                  </div>
                </div>
                <div className="space-y-3 border-t border-purple-100 pt-4">
                  <div className="h-4 w-32 bg-purple-100 rounded mb-4"></div>
                  {[1, 2].map(j => (
                    <div key={j} className="flex items-center justify-between bg-white p-3 rounded-lg border border-gray-100">
                       <div className="flex gap-3 items-center">
                          <div className="h-8 w-8 bg-gray-100 rounded"></div>
                          <div className="space-y-2">
                             <div className="h-3 w-40 bg-gray-200 rounded"></div>
                             <div className="h-2 w-24 bg-gray-100 rounded"></div>
                          </div>
                       </div>
                       <div className="flex gap-2">
                          <div className="h-8 w-8 bg-gray-100 rounded-lg"></div>
                          <div className="h-8 w-8 bg-gray-100 rounded-lg"></div>
                          <div className="h-8 w-8 bg-gray-100 rounded-lg"></div>
                       </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
        {!isLoading && pendingRequests !== null && groupedUsers.length === 0 && (
          <p className="text-gray-500 text-center py-4">No pending requests found</p>
        )}
        {groupedUsers.slice(0, 2).map((user: any, index: number) => {
          return (
            <div
              key={`${user._id || user.id || 'usr'}-${index}`}
              className="rounded-lg border border-gray-200 bg-[#FAF5FF] p-4 shadow-sm" >
              <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-purple-400 to-pink-400 text-lg font-semibold text-white">
                    {user.name?.charAt(0) || '?'}
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between ">
                      <p className="text-sm font-semibold text-[#312C85]" style={{ ...FONTS.dashboard.header }}>
                        {user.name || 'Unknown'}
                      </p>
                      <div className=" flex-col justify-between gap-4" style={{ ...FONTS.smalltext }} >
                        <span className="text-xs text-gray-500 border rounded-md border-[#DAB2FF] pl-2 pr-2">
                          ID: {user.memberId || user._id || 'N/A'}
                        </span>
                        <span className="rounded-md bg-yellow-100 px-2 py-0.5 text-xs font-medium text-yellow-700">
                          {user.requests || 0} Requests
                        </span>
                        <span className="rounded-md bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
                          {user.activeIssues || 0} Active Issues
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-4  text-gray-600 mt-4" style={{ ...FONTS.smalltext }}>
                      <span>{user.email || 'No email'}</span>
                      <span className="hidden sm:inline">•</span>
                      <span>{user.phone || 'No phone'}</span>
                    </div>
                    <div className="flex flex-wrap gap-4  text-gray-600" style={{ ...FONTS.smalltext }}>
                      <span>Member since {user.memberSince || 'Unknown'}</span>
                      <span className="hidden sm:inline">•</span>
                      <span>Oldest request: {user.oldestRequest || 'Unknown'}</span>
                    </div>
                    <div className="flex flex-wrap gap-4  text-gray-600" style={{ ...FONTS.smalltext }}>
                      <span>Currently borrowed: {user.currentlyBorrowed || 0} book(s)</span>
                      <span className="hidden sm:inline">•</span>
                      <span>Total borrowing history: {user.totalBorrowingHistory || 0} book(s)</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className=" pt-4">
                <div className="mb-3 flex items-center gap-2">
                  <img src={booksIcon} alt="" className="h-4 w-4" />
                  <p className=" text-gray-700" style={{ ...FONTS.dashboard.subheader }}>Requested Books:</p>
                </div>
                <div className="flex flex-col gap-3">
                  {(user.books || []).map((book: any, bookIndex: number) => (
                    <div
                      key={`${book._id || book.id || 'bk'}-${bookIndex}`}
                      className="flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-3 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex flex-1 items-start gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-white">
                          <img src={bookk} alt="" className="h-5 w-5" />

                        </div>
                        <div className="flex-1 ">
                          <p className="text-sm font-semibold text-gray-800" style={{ ...FONTS.dashboard.subheader }}>{book.title || 'Unknown Title'}</p>
                          <div className="flex gap-3 mt-2">
                            <p className="text-xs text-gray-600" style={{ ...FONTS.smalltext }}>by {book.author || 'Unknown'}</p>

                            <div className="flex items-center">
                              <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${book.status === 'Pending' || book.status === 'PENDING'
                                  ? 'bg-orange-100 text-orange-700'
                                  : book.status === 'Approved' || book.status === 'APPROVED'
                                    ? 'bg-green-100 text-green-700'
                                    : book.status === 'Rejected' || book.status === 'REJECTED'
                                      ? 'bg-red-100 text-red-700'
                                      : 'bg-gray-100 text-gray-700'
                                }`}>
                                {book.status || 'Pending'}
                              </span>
                            </div>
                          </div>
                          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-gray-500" style={{ ...FONTS.smalltext }}>
                            <span className="flex items-center gap-1">
                              <img src={location} alt="" className="w-4 h-4" />
                              {book.rack || 'Unknown Location'}
                            </span>
                            <span>•</span>
                            <span>Requested: {book.requestedAgo || 'Unknown'}</span>
                            {book.requestId && (
                              <>
                                <span>•</span>
                                <span>Req ID: {book.requestId}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setSelectedRequest({
                              _id: book._id,
                              requestId: book.requestId,
                              requestDate: book.rawRequestDate,
                              status: 'Pending',
                              book: {
                                _id: book._id,
                                title: book.title,
                                author: book.author,
                                category: book.category,
                                location: book.rack,
                                status: book.bookStatus
                              },
                              member: {
                                _id: user._id,
                                memberId: user.memberId,
                                name: user.name,
                                email: user.email,
                                phone: user.phone,
                                address: user.address,
                                memberSince: user.rawMemberSince
                              },
                              currentlyBorrowed: user.currentlyBorrowed,
                              totalHistory: user.totalBorrowingHistory
                            });
                            setshowPendingbook(true);
                          }}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-300 bg-white hover:bg-gray-50">
                          <img src={view} alt="" className="h-4 w-4 text-gray-600" />
                        </button>
                        <button
                          onClick={() => {
                            // Build the request object for approve modal
                            const requestData = {
                              _id: book._id,
                              requestId: book.requestId,
                              book: {
                                _id: book._id,
                                title: book.title,
                                author: book.author,
                                category: book.category,
                              },
                              member: {
                                _id: user._id,
                                name: user.name,
                                email: user.email,
                              }
                            };
                            setSelectedApproveRequest(requestData);
                            setApproveBookRequest(true);
                          }}
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#00A63E] hover:bg-green-600">
                          <img src={accept} alt="" className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => {
                            const requestData = {
                              _id: book._id,
                              requestId: book.requestId,
                              book: {
                                _id: book._id,
                                title: book.title,
                                author: book.author,
                                category: book.category,
                              },
                              member: {
                                _id: user._id,
                                name: user.name,
                                email: user.email,
                              }
                            };
                            setSelectedRejectRequest(requestData);
                            setDeclineRentalRequest(true);
                          }}
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D4183D] hover:bg-red-600">
                          <img src={reject} alt="" className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex gap-2 sm:ml-auto border-t mt-4 justify-end pt-4  border-[#E9D4FF]" style={{ ...FONTS.navbar }}>
              </div>
            </div>
          )
        })}
      </div>

      {showEditmember && selectedMember && (
        < Editmember
          onClose={() => setEditmember(false)}
          member={selectedMember}
        />
      )}
      {viewMember && (
        <ViewMemberModal
          member={viewMember}
          onClose={() => setViewMember(null)}
          finePerDay={5}
        />
      )}
      {showPendingbook && selectedRequest && (
        <Pendingbook
          request={selectedRequest}
          onClose={() => {
            setshowPendingbook(false);
            setSelectedRequest(null);
          }} />
      )}
      {showApproveBookRequest && selectedApproveRequest && (
        <ApproveBookRequest
          request={selectedApproveRequest}
          onClose={() => {
            setApproveBookRequest(false);
            setSelectedApproveRequest(null);
          }} />
      )}
      {showDeclineRentalRequest && selectedRejectRequest && (
        <DeclineRentalRequest
          request={selectedRejectRequest}
          onClose={() => {
            setDeclineRentalRequest(false);
            setSelectedRejectRequest(null);
          }} />
      )}
    </div>
  );
};