import React, { useEffect, useState, useRef, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../store/store";
import { fetchAllIssues, returnBookIssue, setPagination } from "../../store/slices/issuedBooksSlice";
import { fetchBooks, fetchMembers, fetchStatCards } from "../../store/slices/dashboardSlice";
import { COLORS, FONTS } from "../../uiconstants/constants";
import toast from "react-hot-toast";
import Loader from "../../components/shared/Loader";
import TableSkeleton from "../../components/shared/TableSkeleton";
import Pagination from "../../components/shared/Pagination";

import IssueBook from "../../components/IssueBook/IssueBook";
import ReturnBook from "../../components/ReturnBook/ReturnBook";
import { CheckCircle } from "lucide-react";

const IssuedBooks: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { issues, isLoading: issuesLoading, error: issuesError, total, page, limit, totalPages } = useSelector((state: RootState) => state.issuedBooks);
  // Using dashboard slice for sync
  const { books, members } = useSelector((state: RootState) => state.dashboard);
  const [issueModal, setIssueModal] = useState(false);
  const [returnModal, setReturnModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'active' | 'returned'>('active');

  const [hasFetched, setHasFetched] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      await dispatch(fetchAllIssues({ page, limit, status: activeTab }));
      setHasFetched(true);
    };
    loadData();
  }, [dispatch, page, limit, activeTab]);

  useEffect(() => {
    // Increase limits to ensure lookups are successful
    if (!books || books.length < 500) {
      dispatch(fetchBooks({ page: 1, limit: 1000 }));
    }
    if (!members || members.length < 500) {
      dispatch(fetchMembers({ page: 1, limit: 1000 }));
    }
  }, [dispatch, books?.length, members?.length]);

  const handlePageChange = (newPage: number) => {
    dispatch(setPagination({ page: newPage, limit }));
  };

  const handleReturn = async (id: string) => {
    try {
      await dispatch(returnBookIssue(id)).unwrap();

      // CRITICAL: Refresh all related data to prevent stale state issues
      await Promise.all([
        dispatch(fetchAllIssues({ page, limit, status: activeTab })),
        dispatch(fetchBooks({ page: 1, limit: 1000 })),
        dispatch(fetchMembers({ page: 1, limit: 1000 })),
        dispatch(fetchStatCards())
      ]);

      toast.success("Book returned successfully!");
    } catch (error) {
      console.error("Failed to return book:", error);
      toast.error("Failed to return book");
    }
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

  const getStatusDisplay = (issue: any) => {
    const now = new Date();
    const dueDate = issue.dueDate ? new Date(issue.dueDate) : null;
    const returnDate = issue.returnDate ? new Date(issue.returnDate) : null;

    if (returnDate || issue.status?.toLowerCase() === "returned") {
      return { text: "Returned", isOverdue: false };
    }

    // Trust backend daysOverdue if available and status is Overdue
    if (issue.status?.toLowerCase() === "overdue" || (dueDate && now > dueDate)) {
      const days = issue.daysOverdue || Math.ceil((now.getTime() - (dueDate?.getTime() || 0)) / (1000 * 60 * 60 * 24));
      return { text: `Overdue (${days} days)`, isOverdue: true };
    }

    if (dueDate) {
      const daysLeft = Math.ceil((dueDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
      return { text: `Active (${daysLeft} days left)`, isOverdue: false };
    }

    return { text: "Active", isOverdue: false };
  };

  const booksList = [...(issues || [])].sort((a: any, b: any) => {
    const dateA = new Date(a.issueDate || a.createdAt || 0).getTime();
    const dateB = new Date(b.issueDate || b.createdAt || 0).getTime();
    return dateB - dateA;
  });

  const activeIssues = booksList.filter(issue => !issue.returnDate && issue.status?.toLowerCase() !== "returned");
  const returnedIssues = booksList.filter(issue => issue.returnDate || issue.status?.toLowerCase() === "returned");

  // Since we're passing status to server, booksList will already be filtered
  // But we keep client-side filter as an extra safety layer
  const displayedIssues = activeTab === 'active' ? activeIssues : returnedIssues;

  // Create lookup maps for books and members
  const booksMap = React.useMemo(() => {
    const map: Record<string, any> = {};
    books?.forEach((book: any) => {
      map[book._id] = book;
    });
    return map;
  }, [books]);

  const membersMap = React.useMemo(() => {
    const map: Record<string, any> = {};
    members?.forEach((member: any) => {
      map[member._id] = member;
    });
    return map;
  }, [members]);

  // Helper to get book title - check both populated object and ID lookup
  const getBookTitle = (issue: any) => {
    // 1. Check if book object is already populated
    const bookObj = issue.book || issue.bookId;
    if (bookObj && typeof bookObj === "object") {
      if (bookObj.title) return bookObj.title;
      if (bookObj.bookTitle) return bookObj.bookTitle;
    }

    // 2. Fallback to lookup in map using any available ID
    const possibleId = (typeof issue.book === "string" ? issue.book : null) ||
      (typeof issue.bookId === "string" ? issue.bookId : null) ||
      (issue.book?._id) ||
      (issue.bookId?._id);

    if (possibleId && booksMap[possibleId]) {
      return booksMap[possibleId].title || possibleId;
    }

    return "Unknown Book";
  };

  // Helper to get member name - check both populated object and ID lookup
  const getMemberName = (issue: any) => {
    // 1. Check if member object is already populated
    const memberObj = issue.member || issue.memberId;
    if (memberObj && typeof memberObj === "object") {
      if (memberObj.name) return memberObj.name;
      if (memberObj.fullName) return memberObj.fullName;
    }

    // 2. Fallback to lookup in map using any available ID
    const possibleId = (typeof issue.member === "string" ? issue.member : null) ||
      (typeof issue.memberId === "string" ? issue.memberId : null) ||
      (issue.member?._id) ||
      (issue.memberId?._id);

    if (possibleId && membersMap[possibleId]) {
      return membersMap[possibleId].name;
    }

    return "Unknown Member";
  };

  const isLoading = issuesLoading;

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-semibold text-xl">Issued Books Management</h2>
        <div className="flex gap-3">
          <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm transition-colors shadow-sm font-medium"
            onClick={() => setReturnModal(true)}>
            + Return Book
          </button>
          <button className="bg-black hover:bg-gray-800 text-white px-4 py-2 rounded-lg text-sm transition-colors shadow-sm font-medium"
            onClick={() => setIssueModal(true)}>
            + Issue Book
          </button>
        </div>
      </div>

      <div className="flex gap-6 mb-6 border-b border-gray-200">
        <button
          className={`pb-3 px-1 text-sm font-medium transition-all relative ${activeTab === 'active'
            ? 'text-black'
            : 'text-gray-500 hover:text-gray-700'
            }`}
          onClick={() => {
            setActiveTab('active');
            dispatch(setPagination({ page: 1, limit }));
          }}
        >
          Active Issues
          {activeTab === 'active' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-black rounded-full" />
          )}
          <span className={`ml-2 px-2 py-0.5 rounded-full text-[10px] ${activeTab === 'active' ? 'bg-black text-white' : 'bg-gray-100 text-gray-600'}`}>
            {activeTab === 'active' ? total : '-'}
          </span>
        </button>
        <button
          className={`pb-3 px-1 text-sm font-medium transition-all relative ${activeTab === 'returned'
            ? 'text-black'
            : 'text-gray-500 hover:text-gray-700'
            }`}
          onClick={() => {
            setActiveTab('returned');
            dispatch(setPagination({ page: 1, limit }));
          }}
        >
          Returned Books
          {activeTab === 'returned' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-black rounded-full" />
          )}
          <span className={`ml-2 px-2 py-0.5 rounded-full text-[10px] ${activeTab === 'returned' ? 'bg-black text-white' : 'bg-gray-100 text-gray-600'}`}>
            {activeTab === 'returned' ? total : '-'}
          </span>
        </button>
      </div>
      <div className="bg-white ">
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-sm rounded-xl shadow border border-[#0000001A]">
            <thead className="bg-[#F9FAFB] text-gray-600 uppercase text-xs"
              style={{ ...FONTS.table.header }}>
              <tr className="text-gray-500 text-left">
                <th className="py-3 px-4">Book Title</th>
                <th className="py-3 px-4">Member Name</th>
                <th className="py-3 px-4">Issue Date</th>
                <th className="py-3 px-4">Issue Time</th>
                <th className="py-3 px-4">Due Date</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Fine</th>
                {activeTab === 'returned' ? (
                  <>
                    <th className="py-3 px-4">Return Date</th>
                    <th className="py-3 px-4">Return Time</th>
                    <th className="py-3 px-4">Status</th>
                  </>
                ) : (
                  <>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-center">Actions</th>
                  </>
                )}
              </tr>
            </thead>

            {(isLoading && issues.length === 0) ? (
              <tbody className="divide-y divide-gray-200">
                <TableSkeleton rows={8} columns={activeTab === 'returned' ? 10 : 8} />
              </tbody>
            ) : issuesError ? (

              <tbody>
                <tr>
                  <td colSpan={9} className="py-8 text-center text-red-500">{issuesError}</td>
                </tr>
              </tbody>
            ) : (
              <tbody>
                {displayedIssues.map((issue: any, index: number) => {
                  const status = getStatusDisplay(issue);
                  const bookTitle = getBookTitle(issue);
                  const memberName = getMemberName(issue);

                  return (
                    <tr key={`${issue._id}-${index}`} className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-4 font-medium" style={{ ...FONTS.Boldtext }}>
                        {bookTitle}
                      </td>
                      <td className="py-3 px-4">{memberName}</td>
                      <td className="py-3 px-4">{formatDate(issue.issueDate)}</td>
                      <td className="py-3 px-4">{formatTime(issue.issueDate)}</td>
                      <td className={status.isOverdue ? "py-3 px-4 text-[#D4183D] font-medium" : "py-3 px-4"}>
                        {formatDate(issue.dueDate)}
                      </td>
                      <td className="py-3 px-4">
                        <span className="border border-[#0000001A] px-2 py-1 rounded text-xs text-gray-500">
                          {issue.issueType}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        {issue.fine > 0 ? (
                          <span className="text-red-600 font-semibold">₹{issue.fine}</span>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </td>
                      {activeTab === 'returned' ? (
                        <>
                          <td className="py-3 px-4">{formatDate(issue.returnDate)}</td>
                          <td className="py-3 px-4">{formatTime(issue.returnDate)}</td>
                          <td className="py-3 px-4">
                            <span className="px-2 py-1 text-xs rounded-md bg-gray-200 text-gray-700">
                              {status.text}
                            </span>
                          </td>
                        </>
                      ) : (
                        <>
                          <td className="py-3 px-4">
                            <span
                              className={`px-2 py-1 text-xs rounded-md ${status.isOverdue
                                ? "bg-[#D4183D] text-white"
                                : issue.returnDate ? "bg-gray-200 text-gray-700" : "bg-[#F0FDF4] text-black border border-[#F0FDF4]"
                                }`}>
                              {status.text}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-center">
                            {!issue.returnDate && issue.status !== "Returned" && (
                              <div className="flex flex-col items-center gap-1">
                                <div
                                  className="bg-green-500 text-white px-3 py-1 rounded text-xs flex items-center gap-2 disabled:opacity-50 shadow-sm"
                                >
                                  <CheckCircle className="w-3.5 h-3.5" />
                                  Book Issued
                                </div>
                                <span className="text-[10px] text-gray-400">ID: {issue._id?.slice(-6)}</span>
                              </div>
                            )}
                          </td>
                        </>
                      )}
                    </tr>
                  );
                })}
                {!isLoading && hasFetched && issues !== null && displayedIssues.length === 0 && (
                  <tr>
                    <td colSpan={9} className="py-8 text-center text-gray-500">No issues found</td>
                  </tr>
                )}
              </tbody>
            )}
          </table>
          {!isLoading && !issuesError && (
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              totalEntries={total}
              limit={limit}
            />
          )}
        </div>
        {isLoading && issues.length === 0 ? (
          <div className="md:hidden space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={`mob-skel-${i}`} className="border rounded-xl p-4 shadow-sm animate-pulse">
                <div className="h-4 w-3/4 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 w-1/2 bg-gray-100 rounded mb-4"></div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-8 bg-gray-50 rounded"></div>
                  <div className="h-8 bg-gray-50 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        ) : issuesError ? (
          <div className="md:hidden py-8 text-center text-red-500">{issuesError}</div>
        ) : (

          <div className="md:hidden space-y-4">
            {displayedIssues.map((issue: any, index: number) => {
              const status = getStatusDisplay(issue);
              const bookTitle = getBookTitle(issue);
              const memberName = getMemberName(issue);

              return (
                <div
                  key={`${issue._id}-${index}`}
                  className="border rounded-xl p-4 shadow-sm"
                >
                  <p className="font-semibold">{bookTitle}</p>
                  <p className="text-sm text-gray-500">{memberName}</p>

                  <div className="grid grid-cols-2 gap-2 text-xs mt-3">
                    <div>
                      <span className="text-gray-400">Issue Date:</span>
                      <br />
                      {formatDate(issue.issueDate)}
                    </div>
                    <div>
                      <span className="text-gray-400">Issue Time:</span>
                      <br />
                      {formatTime(issue.issueDate)}
                    </div>
                    <div>
                      <span className="text-gray-400">Due:</span>
                      <br />
                      <span className={status.isOverdue ? "text-red-600 font-medium" : ""}>
                        {formatDate(issue.dueDate)}
                      </span>
                    </div>
                    {activeTab === 'returned' ? (
                      <>
                        <div>
                          <span className="text-gray-400">Return Date:</span>
                          <br />
                          {formatDate(issue.returnDate)}
                        </div>
                        <div>
                          <span className="text-gray-400">Return Time:</span>
                          <br />
                          {formatTime(issue.returnDate)}
                        </div>
                      </>
                    ) : (
                      <div>
                        <span className="text-gray-400">Type:</span>
                        <br />
                        {issue.issueType}
                      </div>
                    )}
                    <div>
                      <span className="text-gray-400">Fine:</span>
                      <br />
                      {issue.fine > 0 ? (
                        <span className="text-red-600 font-bold">₹{issue.fine}</span>
                      ) : "-"}
                    </div>
                    <div>
                      <span className="text-gray-400">Status:</span>
                      <br />
                      <span
                        className={`font-medium ${status.isOverdue ? "text-red-600" : issue.returnDate ? "text-gray-600" : "text-green-600"
                          }`}  >
                        {status.text}
                      </span>
                    </div>
                  </div>

                  {activeTab === 'active' && !issue.returnDate && issue.status !== "Returned" && (
                    <>
                      <button
                        onClick={() => handleReturn(issue._id)}
                        disabled={isLoading}
                        className="mt-4 w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg text-sm transition-colors disabled:opacity-50 font-medium">
                        Return Book
                      </button>
                      <span className="block text-center text-[10px] text-gray-400 mt-1">ID: {issue._id?.slice(-6)}</span>
                    </>
                  )}
                </div>
              );
            })}
            <div className="mt-4">
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                totalEntries={total}
                limit={limit}
              />
            </div>
          </div>
        )}

      </div>
      {issueModal && (
        <div className="fixed inset-0 z-50" style={{ backgroundColor: 'rgba(0, 0, 0, 0.4)' }}>
          <div className="flex items-center justify-center min-h-screen p-4">
            <div className="bg-white rounded-xl p-6 w-full max-w-lg shadow-lg relative">
              <IssueBook
                onClose={() => setIssueModal(false)}
                currentPage={page}
                limit={limit}
                status={activeTab}
              />
            </div>
          </div>
        </div>
      )}
      {returnModal && (
        <div className="fixed inset-0 z-50" style={{ backgroundColor: 'rgba(0, 0, 0, 0.4)' }}>
          <div className="flex items-center justify-center min-h-screen p-4">
            <div className="bg-white rounded-xl p-6 w-full max-w-lg shadow-lg relative">
              <ReturnBook
                onClose={() => setReturnModal(false)}
                currentPage={page}
                limit={limit}
                status={activeTab}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default IssuedBooks;
