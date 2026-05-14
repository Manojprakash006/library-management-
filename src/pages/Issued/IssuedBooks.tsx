import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../store/store";
import { fetchAllIssues, returnBookIssue } from "../../store/slices/issuedBooksSlice";
import { fetchBooks } from "../../store/slices/booksSlice";
import { fetchMembers } from "../../store/slices/membersSlice";
import { fetchStatCards } from "../../store/slices/dashboardSlice";
import { FONTS } from "../../uiconstants/constants";
import toast from "react-hot-toast";
import Pagination from "../../components/shared/Pagination";

import IssueBook from "../../components/IssueBook/IssueBook";
import ReturnBook from "../../components/ReturnBook/ReturnBook";
import { CheckCircle } from "lucide-react";
import { socketService } from "../../services/socketService";

const IssuedBooks: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { issues, isLoading: issuesLoading, error: issuesError, total, page, limit, totalPages } = useSelector((state: RootState) => state.issuedBooks);
  const { books } = useSelector((state: RootState) => state.books);
  const { members } = useSelector((state: RootState) => state.members);
  const [issueModal, setIssueModal] = useState(false);
  const [returnModal, setReturnModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'active' | 'returned' | 'damaged' | 'lost'>('active');



  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    // Initial fetch
    dispatch(fetchAllIssues({ 
      page: 1, 
      limit: 10, 
      status: activeTab,
      search: searchTerm 
    }));
    dispatch(fetchBooks({ page: 1, limit: 100 }));
    dispatch(fetchMembers({ page: 1, limit: 100 }));
  }, [dispatch, activeTab]);

  useEffect(() => {
    if (!searchTerm) return;
    
    const delayDebounceFn = setTimeout(() => {
      dispatch(fetchAllIssues({ 
        page: 1, 
        limit: 10, 
        status: activeTab,
        search: searchTerm 
      }));
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [dispatch, activeTab, searchTerm]);

  useEffect(() => {
    const refreshIssues = () => {
      dispatch(fetchAllIssues({ 
        page: 1, 
        limit: 10, 
        status: activeTab,
        search: searchTerm 
      }));
      dispatch(fetchStatCards());
    };

    socketService.on('ISSUES_UPDATED', refreshIssues);
    socketService.on('BOOKS_UPDATED', () => dispatch(fetchBooks({ page: 1, limit: 100 })));
    socketService.on('newNotification', (notification: any) => {
      if (notification.type?.includes('ISSUE') || notification.type?.includes('BOOK')) {
        refreshIssues();
      }
    });

    return () => {
      socketService.off('ISSUES_UPDATED');
      socketService.off('BOOKS_UPDATED');
      socketService.off('newNotification');
    };
  }, [dispatch, activeTab, searchTerm]);

  const handlePageChange = (newPage: number) => {
    dispatch(fetchAllIssues({ 
      page: newPage, 
      limit, 
      status: activeTab,
      search: searchTerm 
    }));
  };

  const handleReturn = async (id: string) => {
    try {
      await dispatch(returnBookIssue({ id })).unwrap();

      await Promise.all([
        dispatch(fetchAllIssues({ page, limit, status: activeTab })),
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

  const getBookTitle = (issue: any) => {
    const bookObj = issue.book || issue.bookId;
    if (bookObj && typeof bookObj === "object") {
      if (bookObj.title) return bookObj.title;
      if (bookObj.bookTitle) return bookObj.bookTitle;
    }

    const possibleId = (typeof issue.book === "string" ? issue.book : null) ||
      (typeof issue.bookId === "string" ? issue.bookId : null) ||
      (issue.book?._id) ||
      (issue.bookId?._id);

    if (possibleId && booksMap[possibleId]) {
      return booksMap[possibleId].title || possibleId;
    }

    return "Unknown Book";
  };

  const getMemberName = (issue: any) => {
    const memberObj = issue.member || issue.memberId;
    if (memberObj && typeof memberObj === "object") {
      if (memberObj.name) return memberObj.name;
      if (memberObj.fullName) return memberObj.fullName;
    }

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

  const filteredIssues = useMemo(() => {
    if (!searchTerm.trim()) return issues;

    const lowerSearch = searchTerm.toLowerCase();

    return issues.filter((issue: any) => {
      const bookTitle = getBookTitle(issue).toLowerCase();
      const memberName = getMemberName(issue).toLowerCase();
      const statusText = getStatusDisplay(issue).text.toLowerCase();

      return (
        bookTitle.includes(lowerSearch) ||
        memberName.includes(lowerSearch) ||
        statusText.includes(lowerSearch)
      );
    });
  }, [issues, searchTerm]);

  return (
    <>
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <h2 className="font-semibold text-xl">Issued Books Management</h2>
        
        <div className="flex flex-1 max-w-md w-full md:mx-6">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search by book or member..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <svg
              className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>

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

      <div className="flex gap-6 mb-8 border-b border-[#0000000D] overflow-x-auto custom-scrollbar whitespace-nowrap">
        {['active', 'returned', 'damaged', 'lost'].map((tab) => (
          <button
            key={tab}
            className={`pb-4 px-2 text-sm font-bold transition-all relative capitalize ${activeTab === tab ? 'text-[#4F39F6]' : 'text-gray-400 hover:text-gray-600'}`}
            onClick={() => setActiveTab(tab as any)}
          >
            {tab} {tab === 'active' || tab === 'returned' ? 'Issues' : 'Books'}
            {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#4F39F6] rounded-full" />}
          </button>
        ))}
      </div>

      <div className="bg-white px-4 pb-20">
        {/* Desktop View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-sm rounded-xl shadow border border-[#0000001A]">
            <thead className="bg-[#F9FAFB] text-gray-600 uppercase text-xs">
              <tr className="text-gray-500 text-left">
                <th className="py-3 px-4">Book Title</th>
                <th className="py-3 px-4">Copy ID</th>
                <th className="py-3 px-4">Member Name</th>
                <th className="py-3 px-4">Issue Date</th>
                <th className="py-3 px-4">Issue Time</th>
                <th className="py-3 px-4">Due Date</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Overdue Fine</th>
                {activeTab !== 'active' && <th className="py-3 px-4">Condition Fine</th>}
                {activeTab !== 'active' ? (
                  <>
                    <th className="py-3 px-4">Return Date</th>
                    <th className="py-3 px-4">Return Time</th>
                    <th className="py-3 px-4">Condition</th>
                    {(activeTab === 'damaged' || activeTab === 'lost') && <th className="py-3 px-4">Reason / Remarks</th>}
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
            <tbody>
              {filteredIssues.map((issue: any, index: number) => {
                const status = getStatusDisplay(issue);
                const bookTitle = getBookTitle(issue);
                const memberName = getMemberName(issue);

                return (
                  <tr key={`${issue._id || 'issue'}-${index}`} className="hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 font-medium" style={{ ...FONTS.Boldtext }}>
                      {bookTitle}
                    </td>
                    <td className="py-3 px-4">
                      <span className="bg-indigo-50 text-indigo-700 px-2 py-1 rounded-md text-xs font-bold whitespace-nowrap">
                        {issue.copyNumber || 'N/A'}
                      </span>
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
                      {(issue.overdueFine || 0) > 0 ? (
                        <span className="text-red-600 font-semibold">₹{issue.overdueFine}</span>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>
                    {activeTab !== 'active' && (
                      <td className="py-3 px-4">
                        {(issue.conditionFine || 0) > 0 ? (
                          <span className="text-orange-600 font-semibold">₹{issue.conditionFine}</span>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </td>
                    )}
                    {activeTab !== 'active' ? (
                      <>
                        <td className="py-3 px-4">{formatDate(issue.returnDate)}</td>
                        <td className="py-3 px-4">{formatTime(issue.returnDate)}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 text-xs rounded-md font-medium ${
                            issue.condition === 'Lost' ? 'bg-red-100 text-red-700 border border-red-200' :
                            issue.condition === 'Damaged' ? 'bg-orange-100 text-orange-700 border border-orange-200' :
                            'bg-green-100 text-green-700 border border-green-200'
                          }`}>
                            {issue.condition || 'Good'}
                          </span>
                        </td>
                        {(activeTab === 'damaged' || activeTab === 'lost') && (
                          <td className="py-3 px-4 max-w-[200px]">
                            {issue.remarks ? (
                              <div className="text-xs text-gray-600 bg-gray-50 p-2 rounded border border-gray-100 break-words line-clamp-2" title={issue.remarks}>
                                {issue.remarks}
                              </div>
                            ) : (
                              <span className="text-gray-400 italic text-xs">No reason provided</span>
                            )}
                          </td>
                        )}
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 text-xs rounded-md bg-gray-100 text-gray-600 border border-gray-200">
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
              {!isLoading && filteredIssues.length === 0 && (
                <tr>
                  <td colSpan={10} className="py-8 text-center text-gray-500">
                    {searchTerm ? "No matching books or members found" : "No issues found"}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          {!isLoading && !issuesError && (
            <div className="mt-4">
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                totalEntries={total}
                limit={limit}
              />
            </div>
          )}
        </div>

        {/* Mobile View */}
        <div className="md:hidden space-y-4">
          {isLoading && issues.length === 0 ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={`mob-skel-${i}`} className="border rounded-xl p-4 shadow-sm animate-pulse">
                <div className="h-4 w-3/4 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 w-1/2 bg-gray-100 rounded mb-4"></div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-8 bg-gray-50 rounded"></div>
                  <div className="h-8 bg-gray-50 rounded"></div>
                </div>
              </div>
            ))
          ) : issuesError ? (
            <div className="py-8 text-center text-red-500">{issuesError}</div>
          ) : (
            <>
              {issues.map((issue: any, index: number) => {
                const status = getStatusDisplay(issue);
                const bookTitle = getBookTitle(issue);
                const memberName = getMemberName(issue);

                return (
                  <div key={`${issue._id || 'issue-mob'}-${index}`} className="border rounded-xl p-4 shadow-sm">
                    <p className="font-semibold">{bookTitle}</p>
                    <p className="text-sm text-gray-500">{memberName}</p>

                    <div className="grid grid-cols-2 gap-2 text-xs mt-3">
                      <div>
                        <span className="text-gray-400">Issue Date:</span>
                        <br />
                        {formatDate(issue.issueDate)}
                      </div>
                      <div>
                        <span className="text-gray-400">Due:</span>
                        <br />
                        <span className={status.isOverdue ? "text-red-600 font-medium" : ""}>
                          {formatDate(issue.dueDate)}
                        </span>
                      </div>
                      {activeTab === 'returned' ? (
                        <div>
                          <span className="text-gray-400">Return Date:</span>
                          <br />
                          {formatDate(issue.returnDate)}
                        </div>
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
                      {(activeTab === 'returned' || activeTab === 'damaged' || activeTab === 'lost') && (
                        <div className="col-span-2">
                          <span className="text-gray-400">Condition & Reason:</span>
                          <br />
                          <div className="flex flex-col gap-1 mt-1">
                            <span className={`inline-block px-2 py-0.5 text-[10px] rounded font-bold w-fit ${
                              issue.condition === 'Lost' ? 'bg-red-100 text-red-700' :
                              issue.condition === 'Damaged' ? 'bg-orange-100 text-orange-700' :
                              'bg-green-100 text-green-700'
                            }`}>
                              {issue.condition || 'Good'}
                            </span>
                            {issue.remarks && (
                              <p className="text-[11px] text-gray-500 italic bg-gray-50 p-1.5 rounded border border-gray-100">
                                {issue.remarks}
                              </p>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <span className={`px-2 py-1 text-xs rounded-md ${status.isOverdue ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"}`}>
                        {status.text}
                      </span>
                      {activeTab === 'active' && !issue.returnDate && (
                        <button
                          onClick={() => handleReturn(issue._id)}
                          className="bg-green-500 text-white px-4 py-1 rounded text-xs font-medium"
                        >
                          Return
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
              {!isLoading && (
                <div className="mt-4">
                  <Pagination
                    currentPage={page}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                    totalEntries={total}
                    limit={limit}
                  />
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {issueModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg shadow-lg">
            <IssueBook
              onClose={() => setIssueModal(false)}
              currentPage={page}
              limit={limit}
              status={activeTab}
            />
          </div>
        </div>
      )}

      {returnModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg shadow-lg">
            <ReturnBook
              onClose={() => setReturnModal(false)}
              currentPage={page}
              limit={limit}
              status={activeTab}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default IssuedBooks;
