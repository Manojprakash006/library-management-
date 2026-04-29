import React, { useState, useEffect, useMemo, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Eye, Check, X } from "lucide-react";
import { FONTS } from "../../uiconstants/constants";
import Pendingbook from "../../components/request/Pendingbook";
import ApproveBook from "../../components/Dashboard/QuickAction/Approverequest";
import RejectBook from "../../components/Dashboard/QuickAction/Rejectbook";
import type { AppDispatch, RootState } from "../../store/store";
import { fetchAllRequests, setPagination, fetchPendingRequestsCount } from "../../store/slices/requestsSlice";
import { fetchBooks } from "../../store/slices/booksSlice";
import { fetchMembers } from "../../store/slices/membersSlice";
import Loader from "../../components/shared/Loader";
import IssueBook from "../../components/IssueBook/IssueBook";
import Pagination from "../../components/shared/Pagination"; // Keep import if needed elsewhere or just remove if unused

const BooksRequest = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { requests, pendingCount, isLoading, error, total } = useSelector((state: RootState) => state.requests);
  const { books, isLoading: isLoadingBooks } = useSelector((state: RootState) => state.books);
  const { members, isLoading: isLoadingMembers } = useSelector((state: RootState) => state.members);

  const [showPendingbook, setshowPendingbook] = useState(false);
  const [showApprovebook, setshowApprovebook] = useState(false);
  const [showRejectbook, setshowRejectbook] = useState(false);
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);
  const [showIssueBook, setShowIssueBook] = useState(false);
  const [activeTab, setActiveTab] = useState<'pending' | 'history'>('pending');

  const [searchTerm, setSearchTerm] = useState("");
  const [hasFetched, setHasFetched] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  useEffect(() => {
    const loadData = async () => {
      const promises = [
        dispatch(fetchAllRequests({ 
          page: 1, 
          limit: 1000, 
          status: activeTab === 'pending' ? 'pending' : 'history' 
        })),
        dispatch(fetchPendingRequestsCount())
      ];

      // Fetch lookups only if they aren't fully loaded
      if (!books || books.length < 500) {
        promises.push(dispatch(fetchBooks({ page: 1, limit: 1000 })));
      }
      if (!members || members.length < 500) {
        promises.push(dispatch(fetchMembers({ page: 1, limit: 1000 })));
      }

      await Promise.all(promises);
      setHasFetched(true);
    };
    loadData();
  }, [dispatch, activeTab]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, activeTab]);



  // Create lookup maps for books and members
  const booksMap = useMemo(() => {
    const map: Record<string, any> = {};
    books?.forEach((book: any) => {
      map[book._id] = book;
    });
    return map;
  }, [books]);

  const membersMap = useMemo(() => {
    const map: Record<string, any> = {};
    members?.forEach((member: any) => {
      map[member._id] = member;
    });
    return map;
  }, [members]);

  const handleOpenApprove = (id: string) => {
    setSelectedRequestId(id);
    setshowApprovebook(true);
  };

  const handleOpenReject = (id: string) => {
    setSelectedRequestId(id);
    setshowRejectbook(true);
  };

  const handleViewPending = (id: string) => {
    setSelectedRequestId(id);
    setshowPendingbook(true);
  };



  const getBookDetails = (item: any) => {
    // 1. Check if 'book' or 'bookId' is already populated object
    const bookObj = item.book || item.bookId;
    if (bookObj && typeof bookObj === 'object' && bookObj.title) {
      return {
        title: bookObj.title,
        author: bookObj.author || "N/A"
      };
    }

    // 2. Fallback to lookup using ID
    const id = (typeof item?.book === 'string' ? item.book : null) ||
               (typeof item?.bookId === 'string' ? item.bookId : null);

    if (id && booksMap[id]) {
      return {
        title: booksMap[id].title || "N/A",
        author: booksMap[id].author || "author" in booksMap[id] ? booksMap[id].author : "N/A"
      };
    }

    return {
      title: isLoadingBooks ? "Loading..." : item.bookTitle || "N/A",
      author: isLoadingBooks ? "Loading..." : item.bookAuthor || "N/A"
    };
  };



  const getMemberDetails = (item: any) => {
    // 1. Check if 'item.member' is a populated object
    const memberObj = item.member || item.memberId;
    if (memberObj && typeof memberObj === 'object' && memberObj.name) {
      return {
        name: memberObj.name,
        memberId: memberObj.memberId || "N/A",
        email: memberObj.email || "N/A",
        phone: memberObj.phoneNumber || memberObj.phone || "N/A"
      };
    }

    // 2. Fallback to lookup using ID
    const id = (typeof item?.member === 'string' ? item.member : null) ||
               (typeof item?.memberId === 'string' ? item.memberId : null);

    if (id && membersMap[id]) {
      const found = membersMap[id];
      return {
        name: found.name || "N/A",
        memberId: found.memberId || "N/A",
        email: found.email || "N/A",
        phone: found.phoneNumber || found.phone || "N/A"
      };
    }

    return {
      name: isLoadingMembers ? "Loading..." : "N/A",
      memberId: isLoadingMembers ? "..." : "N/A",
      email: isLoadingMembers ? "..." : "N/A",
      phone: isLoadingMembers ? "..." : "N/A"
    };
  };




  const getActiveIssuesCount = (item: any) => {
    if (item.currentlyBorrowed !== undefined) {
      return item.currentlyBorrowed;
    }
    if (item.activeBookIds && Array.isArray(item.activeBookIds)) {
      return item.activeBookIds.length;
    }
    return 0;
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).replace(/ /g, '-');
  };

  const formatTime = (dateString: string) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  const rawRequestsList = [...(requests || [])].sort((a: any, b: any) => {
    const dateA = new Date(a.requestDate || a.createdAt || 0).getTime();
    const dateB = new Date(b.requestDate || b.createdAt || 0).getTime();
    return dateB - dateA;
  });

  const requestsList = useMemo(() => {
    let list = [...rawRequestsList];

    // First filter by tab
    if (activeTab === 'pending') {
      list = list.filter((item: any) => item.status?.toLowerCase() === 'pending');
    } else {
      list = list.filter((item: any) => item.status?.toLowerCase() !== 'pending');
    }

    // Then filter by search term
    if (!searchTerm) return list;
    const term = searchTerm.toLowerCase();
    return list.filter((item: any) => {
      const bookDetails = getBookDetails(item);
      const memberDetails = getMemberDetails(item);
      const requestId = item.requestId || item._id?.slice(-6);
      return (
        bookDetails.title.toLowerCase().includes(term) ||
        memberDetails.name.toLowerCase().includes(term) ||
        memberDetails.memberId.toLowerCase().includes(term) ||
        requestId.toLowerCase().includes(term)
      );
    });
  }, [rawRequestsList, searchTerm, activeTab, booksMap, membersMap]);

  const paginatedRequests = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return requestsList.slice(startIndex, startIndex + itemsPerPage);
  }, [requestsList, currentPage, itemsPerPage]);

  const displayPendingCount = pendingCount || 0;

  return (
    <div className="w-full rounded-xl bg-white p-4 overflow-x-auto">
      <div className="mb-6 flex flex-col gap-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <h2 style={{ ...FONTS.model.header }}>Online Book Requests</h2>
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder={`Search ${activeTab === 'pending' ? 'pending' : 'history'}...`}
                className="w-full rounded-lg border border-gray-200 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button
              className="w-full sm:w-auto rounded-lg bg-black px-4 py-2 text-sm text-white whitespace-nowrap"
              onClick={() => setShowIssueBook(true)}
            >
              + Issue Book
            </button>
          </div>
        </div>

        <div className="flex items-center border-b border-gray-100">
          <button
            onClick={() => setActiveTab('pending')}
            className={`px-6 py-3 text-sm font-semibold transition-all relative ${
              activeTab === 'pending' ? 'text-pink-600' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Pending Requests
            <span className="ml-2 rounded-full bg-pink-100 px-2 py-0.5 text-[11px] font-bold text-pink-700">
              {displayPendingCount}
            </span>
            {activeTab === 'pending' && (
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-pink-600 rounded-full" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-6 py-3 text-sm font-semibold transition-all relative ${
              activeTab === 'history' ? 'text-pink-600' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Request History
            {activeTab === 'history' && (
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-pink-600 rounded-full" />
            )}
          </button>
        </div>
      </div>

      {error && <p className="text-center text-red-500 py-8">{error}</p>}

      {!error && (

        <div className="border border-gray-100 rounded-xl overflow-hidden shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-4 md:grid-cols-7 bg-gray-50 border-b border-gray-200 px-2 py-3 text-sm font-medium text-gray-700 items-center">
            <p>Request ID</p>
            <p>Book Info</p>
            <p>Member Info</p>
            <p>Type</p>
            <p>Requested On</p>
            <p>Status</p>
            <p className="text-center">Actions / Date</p>
          </div>
          <div className="divide-y divide-gray-200 max-h-[600px] overflow-y-auto">
            {((isLoading || !hasFetched) && requests.length === 0) ? (
              // Skeleton Rows
              Array.from({ length: 5 }).map((_, i) => (
                <div key={`skeleton-${i}`} className="grid grid-cols-1 sm:grid-cols-4 md:grid-cols-7 items-start py-5 px-2 gap-3 animate-pulse">
                  <div className="h-4 w-16 bg-gray-200 rounded"></div>
                  <div className="space-y-2">
                    <div className="h-4 w-32 bg-gray-200 rounded"></div>
                    <div className="h-3 w-24 bg-gray-100 rounded"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-4 w-28 bg-gray-200 rounded"></div>
                    <div className="h-3 w-36 bg-gray-100 rounded"></div>
                  </div>
                  <div className="h-5 w-20 bg-gray-200 rounded-md"></div>
                  <div className="h-4 w-24 bg-gray-100 rounded"></div>
                  <div className="h-6 w-20 bg-gray-200 rounded-full"></div>
                  <div className="flex justify-center gap-2">
                    <div className="h-8 w-8 bg-gray-100 rounded-lg"></div>
                    <div className="h-8 w-8 bg-gray-100 rounded-lg"></div>
                  </div>
                </div>
              ))
            ) : (
              paginatedRequests.map((item: any, index: number) => {
                const bookDetails = getBookDetails(item);
                const memberDetails = getMemberDetails(item);
                const activeIssuesCount = getActiveIssuesCount(item);
                const requestDate = item.requestDate || item.requestedOn || item.createdAt;
                const requestId = item.requestId || item._id?.slice(-6) || `REQ${String((currentPage - 1) * itemsPerPage + index + 1).padStart(3, '0')}`;

                return (
                  <div
                    key={`${item._id || 'req'}-${index}`}
                    className="grid grid-cols-1 sm:grid-cols-4 md:grid-cols-7 items-start py-5 px-2 text-sm gap-3 hover:bg-gray-50 transition-colors"
                  >
                    <p className="font-medium">{requestId}</p>
                    <div>
                      <p className="font-semibold">{bookDetails.title}</p>
                      <p className="text-xs text-gray-500 italic">by {bookDetails.author}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        {memberDetails.name}{" "}
                        <span className="text-xs text-gray-500 font-normal">(ID: {memberDetails.memberId})</span>
                      </p>
                      <p className="text-xs text-gray-500">{memberDetails.email}</p>
                      <p className="text-xs text-gray-500">{memberDetails.phone}</p>
                      <span className="mt-1 inline-block rounded-full bg-blue-50 px-2 py-0.5 text-[10px] text-blue-700 font-medium">
                        {activeIssuesCount} Active Issues
                      </span>
                    </div>
                    <div>
                      <span className={`px-2 py-1 rounded-md text-[10px] font-semibold uppercase tracking-wider ${
                        item.requestType?.includes("Home") ? "bg-purple-100 text-purple-700" : "bg-cyan-100 text-cyan-700"
                      }`}>
                        {item.requestType || "N/A"}
                      </span>
                    </div>
                    <p className="text-gray-600 font-medium">{formatDate(requestDate)}</p>
                    <div>
                      {item.status?.toLowerCase() === "rejected" && (
                        <span className="rounded-full bg-red-500 px-3 py-1 text-xs text-white">
                          Rejected
                        </span>
                      )}

                      {item.status?.toLowerCase() === "pending" && (
                        <span className="rounded-full bg-yellow-500 px-3 py-1 text-xs text-white">
                          Pending
                        </span>
                      )}

                      {item.status?.toLowerCase() === "approved" && (
                        <span className="rounded-full bg-green-500 px-3 py-1 text-xs text-white">
                          Approved
                        </span>
                      )}

                      {item.status?.toLowerCase() === "issued" && (
                        <span className="rounded-full bg-blue-600 px-3 py-1 text-xs text-white">
                          Issued
                        </span>
                      )}

                      {item.status?.toLowerCase() === "returned" && (
                        <span className="rounded-full bg-teal-500 px-3 py-1 text-xs text-white">
                          Returned
                        </span>
                      )}

                      {(item.status?.toLowerCase() === "cancelled" || item.status?.toLowerCase() === "canceled") && (
                        <span className="rounded-full bg-gray-500 px-3 py-1 text-xs text-white">
                          Cancelled
                        </span>
                      )}
                    </div>
                    <div className="flex justify-start md:justify-center gap-2">
                      {item.status?.toLowerCase() === "pending" && (
                        <>
                          <button 
                            className="rounded-lg border border-gray-200 p-2 hover:bg-gray-100 text-gray-600 transition-colors" 
                            onClick={() => handleViewPending(item._id)}
                            title="View request"
                          >
                            <Eye className="h-4 w-4" />
                          </button>

                          <button
                            className="rounded-lg bg-green-500 p-2 hover:bg-green-600 text-white transition-colors shadow-sm"
                            onClick={() => handleOpenApprove(item._id)}
                            title="Approve request"
                          >
                            <Check className="h-4 w-4" />
                          </button>

                          <button
                            className="rounded-lg bg-red-500 p-2 hover:bg-red-600 text-white transition-colors shadow-sm"
                            onClick={() => handleOpenReject(item._id)}
                            title="Reject request"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </>
                      )}

                      {item.status?.toLowerCase() === "rejected" && (
                        <div className="flex flex-col items-center">
                          <span className="text-[10px] text-gray-400 uppercase font-bold">Rejected On</span>
                          <span className="rounded-lg bg-red-50 px-3 py-1 text-xs border border-red-100 text-red-600">
                            {formatDate(item.rejectedDate || item.processedDate || item.updatedAt)}
                          </span>
                        </div>
                      )}

                      {item.status?.toLowerCase() === "approved" && (
                        <div className="flex flex-col items-center">
                          <span className="text-[10px] text-gray-400 uppercase font-bold">Approved On</span>
                          <span className="rounded-lg bg-green-50 px-3 py-1 text-xs border border-green-100 text-green-600">
                            {formatDate(item.processedDate || item.updatedAt)}
                          </span>
                        </div>
                      )}

                      {item.status?.toLowerCase() === "issued" && (
                        <div className="flex flex-col items-center">
                          <span className="text-[10px] text-gray-400 uppercase font-bold">Issued On</span>
                          <span className="rounded-lg bg-blue-50 px-3 py-1 text-xs border border-blue-100 text-blue-600">
                            {formatDate(item.processedDate || item.updatedAt)}
                          </span>
                        </div>
                      )}

                      {item.status?.toLowerCase() === "returned" && (
                        <div className="flex flex-col items-center">
                          <span className="text-[10px] text-gray-400 uppercase font-bold">Returned On</span>
                          <span className="rounded-lg bg-teal-50 px-3 py-1 text-xs border border-teal-100 text-teal-600">
                            {formatDate(item.processedDate || item.updatedAt)}
                          </span>
                        </div>
                      )}

                      {(item.status?.toLowerCase() === "cancelled" || item.status?.toLowerCase() === "canceled") && (
                        <div className="flex flex-col items-center">
                          <span className="text-[10px] text-gray-400 uppercase font-bold">Cancelled On</span>
                          <span className="rounded-lg bg-gray-100 px-3 py-1 text-xs border border-gray-200 text-gray-500">
                            {formatDate(item.updatedAt)}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
            {!isLoading && hasFetched && requestsList.length === 0 && (
              <div className="py-8 text-center text-gray-500">No requests found</div>
            )}
          </div>
          <Pagination
            currentPage={currentPage}
            totalPages={Math.ceil(requestsList.length / itemsPerPage)}
            onPageChange={(page) => setCurrentPage(page)}
            totalEntries={requestsList.length}
            limit={itemsPerPage}
          />
        </div>
      )}

      {showPendingbook && selectedRequestId && (
        <Pendingbook
          onClose={() => setshowPendingbook(false)}
          request={requestsList.find((r: any) => r._id === selectedRequestId)}
        />
      )}
      {showApprovebook && selectedRequestId && (
        <ApproveBook
          onClose={() => setshowApprovebook(false)}
          request={requestsList.find((r: any) => r._id === selectedRequestId)}
        />
      )}
      {showRejectbook && selectedRequestId && (
        <RejectBook
          onClose={() => setshowRejectbook(false)}
          request={requestsList.find((r: any) => r._id === selectedRequestId)}
        />
      )}

      {showIssueBook && (
        <IssueBook onClose={() => setShowIssueBook(false)} />
      )}

    </div>
  );
};

export default BooksRequest;
