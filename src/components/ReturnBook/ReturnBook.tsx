import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FONTS } from "../../uiconstants/constants";
import type { AppDispatch, RootState } from "../../store/store";
import { fetchAllIssues, returnBookIssue } from "../../store/slices/issuedBooksSlice";
import { fetchBooks, fetchMembers, fetchStatCards } from "../../store/slices/dashboardSlice";
import toast from "react-hot-toast";

type ReturnBookProps = {
  onClose: () => void;
  currentPage?: number;
  limit?: number;
  status?: string;
};

const ReturnBook: React.FC<ReturnBookProps> = ({ onClose, currentPage = 1, limit = 10, status = 'active' }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { issues, isLoading } = useSelector((state: RootState) => state.issuedBooks);
  // Using dashboard slice for books and members to keep everything in sync
  const { books, members } = useSelector((state: RootState) => state.dashboard);
  const [selectedIssue, setSelectedIssue] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    // For selecting a book to return, we fetch many active issues
    dispatch(fetchAllIssues({ limit: 1000, status: 'active' }));
    dispatch(fetchBooks({ limit: 1000 }));
    dispatch(fetchMembers({ limit: 1000 }));
  }, [dispatch]);

  const handleReturn = async () => {
    setError(null);
    setSuccess(null);

    if (!selectedIssue) {
      setError("Please select an issued book to return");
      return;
    }

    try {
      await dispatch(returnBookIssue(selectedIssue)).unwrap();
      
      // CRITICAL: Refresh all related data to prevent stale state issues
      await Promise.all([
        dispatch(fetchAllIssues({ page: currentPage, limit, status })),
        dispatch(fetchBooks({ limit: 1000 })),
        dispatch(fetchMembers({ limit: 1000 })),
        dispatch(fetchStatCards())
      ]);

      setSuccess("Book returned successfully!");
      toast.success("Book returned successfully!");
      setTimeout(() => {
        onClose();
      }, 1500);
    } catch (err: any) {
      console.error("Failed to return book:", err);
      setError(err?.message || "Failed to return book. Please try again.");
      toast.error(err?.message || "Failed to return book. Please try again.");
    }
  };

  // Filter only active issues (not returned)
  const activeIssues = issues?.filter((issue: any) => !issue.returnDate && issue.status !== "Returned") || [];

  const formatDate = (dateString: string) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).replace(/ /g, '-');
  };

  // Create lookup maps for books and members
  const booksMap = React.useMemo(() => {
    const map: Record<string, any> = {};
    books?.forEach((book: any) => { map[book._id] = book; });
    return map;
  }, [books]);

  const membersMap = React.useMemo(() => {
    const map: Record<string, any> = {};
    members?.forEach((member: any) => { map[member._id] = member; });
    return map;
  }, [members]);

  const getBookTitle = (issue: any) => {
    // If book is populated object with title
    if (issue.book && typeof issue.book === "object" && issue.book.title) {
      return issue.book.title;
    }
    // If bookId is populated object with title
    if (issue.bookId && typeof issue.bookId === "object" && issue.bookId.title) {
      return issue.bookId.title;
    }
    // If book is an ID string, look up in books map
    if (issue.book && typeof issue.book === "string" && booksMap[issue.book]) {
      return booksMap[issue.book].title;
    }
    // If bookId is an ID string, look up in books map
    if (issue.bookId && typeof issue.bookId === "string" && booksMap[issue.bookId]) {
      return booksMap[issue.bookId].title;
    }
    return "Unknown Book";
  };

  const getMemberName = (issue: any) => {
    // If member is populated object with name
    if (issue.member && typeof issue.member === "object" && issue.member.name) {
      return issue.member.name;
    }
    // If memberId is populated object with name
    if (issue.memberId && typeof issue.memberId === "object" && issue.memberId.name) {
      return issue.memberId.name;
    }
    // If member is an ID string, look up in members map
    if (issue.member && typeof issue.member === "string" && membersMap[issue.member]) {
      return membersMap[issue.member].name;
    }
    // If memberId is an ID string, look up in members map
    if (issue.memberId && typeof issue.memberId === "string" && membersMap[issue.memberId]) {
      return membersMap[issue.memberId].name;
    }
    return "Unknown Member";
  };

  const filteredIssues = activeIssues.filter((issue: any) => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    const title = getBookTitle(issue).toLowerCase();
    const memName = getMemberName(issue).toLowerCase();
    return title.includes(term) || memName.includes(term);
  });

  return (
    <div className="bg-white w-full rounded-xl p-6">
      <div className="flex justify-between items-start pb-4">
        <div>
          <h1 style={{ ...FONTS.header }} className="text-xl font-semibold text-[#0A0A0A]">
            Return Book
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Select an issued book to process the return.
          </p>
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>

      <div className="space-y-4">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700">
            {error}
          </div>
        )}
        {success && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-sm text-green-700">
            {success}
          </div>
        )}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Search and Select Issued Book</label>
          <input
            type="text"
            placeholder="Search by book or member name..."
            className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 mb-2 focus:outline-none focus:ring-2 focus:ring-black/5"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setSelectedIssue("");
            }}
          />
          {activeIssues.length === 0 ? (
            <p className="text-sm text-gray-500 bg-gray-50 p-4 rounded-lg">No active issued books found.</p>
          ) : filteredIssues.length === 0 ? (
            <p className="text-sm text-gray-500 bg-gray-50 p-4 rounded-lg">No matching books found for "{searchTerm}".</p>
          ) : (
            <div className="w-full bg-white border border-gray-200 rounded-lg max-h-48 overflow-y-auto">
              {filteredIssues.map((issue: any) => (
                <div
                  key={issue._id}
                  className={`px-3 py-2.5 cursor-pointer border-b border-gray-100 last:border-b-0 transition-colors ${
                    selectedIssue === issue._id
                      ? "bg-green-50 text-green-800 border-l-4 border-l-green-500"
                      : "text-gray-700 hover:bg-gray-50 border-l-4 border-l-transparent"
                  }`}
                  onClick={() => setSelectedIssue(issue._id)}
                >
                  <div className="text-sm font-medium">{getBookTitle(issue)}</div>
                  <div className="text-xs mt-1 text-gray-500">
                    {getMemberName(issue)} <span className="mx-1">•</span> Due: {formatDate(issue.dueDate)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {selectedIssue && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            {(() => {
              const selectedIssueData = activeIssues.find((i: any) => i._id === selectedIssue);
              if (!selectedIssueData) return null;
              return (
                <>
                  <p className="text-sm text-green-800">
                    <span className="font-medium">Book:</span> {getBookTitle(selectedIssueData)}
                  </p>
                  <p className="text-sm text-green-800">
                    <span className="font-medium">Member:</span> {getMemberName(selectedIssueData)}
                  </p>
                  <p className="text-sm text-green-800">
                    <span className="font-medium">Issue Type:</span> {selectedIssueData?.issueType}
                  </p>
                </>
              );
            })()}
          </div>
        )}
      </div>

      <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
        <button
          onClick={onClose}
          className="px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={handleReturn}
          disabled={isLoading || !selectedIssue || activeIssues.length === 0}
          className="px-4 py-2 rounded-lg bg-green-600 text-white text-sm font-medium hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? "Processing..." : "Return Book"}
        </button>
      </div>
    </div>
  );
};

export default ReturnBook;
