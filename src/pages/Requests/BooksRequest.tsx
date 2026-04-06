import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import view from "../../assets/login/view.png";
import accept from "../../assets/accept.png";
import reject from "../../assets/reject.png";
import { FONTS } from "../../uiconstants/constants";
import Pendingbook from "../../components/request/Pendingbook";
import ApproveBook from "../../components/Dashboard/QuickAction/Approverequest";
import RejectBook from "../../components/Dashboard/QuickAction/Rejectbook";
import type { AppDispatch, RootState } from "../../store/store";
import { fetchAllRequests } from "../../store/slices/requestsSlice";
import { fetchBooks } from "../../store/slices/booksSlice";
import { fetchMembers } from "../../store/slices/membersSlice";
import Loader from "../../components/shared/Loader";
import IssueBook from "../../components/IssueBook/IssueBook";

const BooksRequest = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { requests, pendingCount, isLoading, error } = useSelector((state: RootState) => state.requests);
  const { books } = useSelector((state: RootState) => state.books);
  const { members } = useSelector((state: RootState) => state.members);
  
  const [showPendingbook, setshowPendingbook] = useState(false);
  const [showApprovebook, setshowApprovebook] = useState(false);
  const [showRejectbook, setshowRejectbook] = useState(false);
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);
  const [showIssueBook, setShowIssueBook] = useState(false);

  useEffect(() => {
    dispatch(fetchAllRequests());
    dispatch(fetchBooks());
    dispatch(fetchMembers());
  }, [dispatch]);

  // Create lookup maps
  const booksMap = books?.reduce((map: Record<string, any>, book: any) => {
    map[book._id] = book;
    return map;
  }, {}) || {};

  const membersMap = members?.reduce((map: Record<string, any>, member: any) => {
    map[member._id] = member;
    return map;
  }, {}) || {};

  // Helper functions to get names
  const getBookDetails = (request: any) => {
    // If book is populated object
    if (request.book?.title) return { title: request.book.title, author: request.book.author || "Unknown" };
    // If bookId is a string ID, look up in booksMap
    const bookId = typeof request.bookId === "string" ? request.bookId : request.bookId?._id;
    const book = bookId ? booksMap[bookId] : null;
    return { title: book?.title || "Unknown Book", author: book?.author || "Unknown" };
  };

  const getMemberDetails = (request: any) => {
    // If member is populated object
    if (request.member?.name) {
      return {
        name: request.member.name,
        email: request.member.email || "-",
        phone: request.member.phone || "-",
        memberId: request.member.memberId || request.member._id?.slice(-6) || "-"
      };
    }
    // If memberId is a string ID, look up in membersMap
    const memberId = typeof request.memberId === "string" ? request.memberId : request.memberId?._id;
    const member = memberId ? membersMap[memberId] : null;
    return {
      name: member?.name || "Unknown Member",
      email: member?.email || "-",
      phone: member?.phone || "-",
      memberId: member?.memberId || member?._id?.slice(-6) || "-"
    };
  };

  const getActiveIssues = (request: any) => {
    // Use currentlyBorrowed or activeBookIds from request object directly
    return request?.currentlyBorrowed || request?.activeBookIds?.length || 0;
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).replace(/ /g, ' ');
  };

  const handleViewPending = (requestId: string) => {
    setSelectedRequestId(requestId);
    setshowPendingbook(true);
  };

  const handleOpenApprove = (requestId: string) => {
    setSelectedRequestId(requestId);
    setshowApprovebook(true);
  };

  const handleOpenReject = (requestId: string) => {
    setSelectedRequestId(requestId);
    setshowRejectbook(true);
  };

  const requestsList = [...(requests || [])].sort((a: any, b: any) => {
    const dateA = new Date(a.requestDate || a.createdAt || 0).getTime();
    const dateB = new Date(b.requestDate || b.createdAt || 0).getTime();
    return dateB - dateA;
  });
  const displayPendingCount = pendingCount || requestsList.filter((r: any) => r.status === "Pending").length;

  return (
    <div className="w-full rounded-xl bg-white p-4 overflow-x-auto">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 style={{ ...FONTS.model.header }}>Online Book Requests</h2>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-pink-100 px-3 py-1 text-sm font-medium">
            {displayPendingCount} Pending
          </span>
          <button 
            className="rounded-lg bg-black px-4 py-2 text-sm text-white"
            onClick={() => setShowIssueBook(true)}
          >
            + Issue Book
          </button>
        </div>
      </div>

      {isLoading && <Loader text="Loading requests..." className="min-h-[200px]" />}
      {error && <p className="text-center text-red-500 py-8">{error}</p>}

      {!isLoading && !error && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-6 border border-gray-200 px-2 py-3 text-sm font-medium text-gray-700">
            <p>Request ID</p>
            <p>Book Title</p>
            <p>Member Name</p>
            <p>Requested On</p>
            <p>Status</p>
            <p className="text-center">Actions</p>
          </div>
          {requestsList.map((item: any, index: number) => {
            const bookDetails = getBookDetails(item);
            const memberDetails = getMemberDetails(item);
            const activeIssues = getActiveIssues(item);
            const requestDate = item.requestDate || item.requestedOn || item.createdAt;
            const requestId = item.requestId || item._id?.slice(-6) || `REQ${String(index + 1).padStart(3, '0')}`;

            return (
              <div
                key={`${item._id || 'req'}-${index}`}
                className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-6 items-start border border-gray-200 py-5 px-2 text-sm gap-3"
              >
                <p className="font-medium">{requestId}</p>
                <div>
                  <p className="font-semibold">{bookDetails.title}</p>
                  <p className="text-xs text-gray-500">by {bookDetails.author}</p>
                </div>
                <div>
                  <p className="font-semibold">
                    {memberDetails.name}{" "}
                    <span className="text-xs text-gray-500">(ID: {memberDetails.memberId})</span>
                  </p>
                  <p className="text-xs text-gray-500">{memberDetails.email}</p>
                  <p className="text-xs text-gray-500">{memberDetails.phone}</p>
                  <span className="mt-1 inline-block rounded-full bg-blue-200 px-2 py-0.5 text-xs text-blue-700">
                    {activeIssues} Active Issues
                  </span>
                </div>
                <p>{formatDate(requestDate)}</p>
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
                </div>
                <div className="flex justify-start md:justify-center gap-2">
                  {item.status?.toLowerCase() === "pending" && (
                    <>
                      <button className="rounded-lg border p-2 hover:bg-gray-100">
                        <img
                          src={view}
                          alt="view"
                          className="h-4 w-4"
                          onClick={() => handleViewPending(item._id)}
                        />
                      </button>

                      <button
                        className="rounded-lg bg-green-500 p-2"
                        onClick={() => handleOpenApprove(item._id)}
                      >
                        <img src={accept} alt="accept" className="h-4 w-4" />
                      </button>

                      <button
                        className="rounded-lg bg-red-500 p-2"
                        onClick={() => handleOpenReject(item._id)}
                      >
                        <img src={reject} alt="reject" className="h-4 w-4" />
                      </button>
                    </>
                  )}

                  {item.status?.toLowerCase() === "rejected" && (
                    <span className="rounded-lg bg-gray-100 px-3 py-1 text-xs border border-gray-200">
                      {formatDate(item.rejectedDate || item.updatedAt)}
                    </span>
                  )}

                  {item.status?.toLowerCase() === "approved" && (
                    <span
                      className="rounded-lg bg-gray-100 px-3 py-1 text-xs border border-gray-200"
                      onClick={() => setshowApprovebook(true)}
                    >
                      Processed
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </>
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
