import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FONTS } from "../../uiconstants/constants";
import type { AppDispatch, RootState } from "../../store/store";
import { fetchBooks, fetchMembers, issueBook } from "../../store/slices/dashboardSlice";
import { fetchAllIssues } from "../../store/slices/issuedBooksSlice";
import toast from "react-hot-toast";

type IssueCardProps = {
  onClose: () => void;
};

const IssueBook: React.FC<IssueCardProps> = ({ onClose }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { books, members, isLoading } = useSelector((state: RootState) => state.dashboard);

  const [selectedBook, setSelectedBook] = useState<string>("");
  const [selectedMember, setSelectedMember] = useState<string>("");
  const [issueType, setIssueType] = useState<"inside" | "home">("home");
  const [days, setDays] = useState<number>(7);

  const booksList = books || [];
  const membersList = members || [];
  
  const selectedBookObj = booksList.find((b: any) => b._id === selectedBook);
  const isReferenceBook = selectedBookObj?.bookType === "Reference Book";

  useEffect(() => {
    dispatch(fetchBooks());
    dispatch(fetchMembers());
  }, [dispatch]);

  useEffect(() => {
    if (isReferenceBook && issueType === "home") {
      setIssueType("inside");
    }
  }, [isReferenceBook, issueType]);

  const handleIssue = async () => {
    if (!selectedBook || !selectedMember) {
      toast.error("Please select a book and a member");
      return;
    }

    const payload: any = {
      bookId: selectedBook,
      memberId: selectedMember,
      issueType: issueType === "home" ? "Taking Home" : "Reading Inside Library",
    };

    // Only add numberOfDays for Taking Home, not for Reading Inside Library
    if (issueType === "home") {
      payload.numberOfDays = days;
    }

    try {
      await dispatch(issueBook(payload)).unwrap();
      await dispatch(fetchBooks());
      await dispatch(fetchAllIssues());
      toast.success("Book issued successfully");
      onClose();
    } catch (error: any) {
      console.error("Failed to issue book:", error);
      toast.error(typeof error === 'string' ? error : (error?.message || "Failed to issue book. It may be out of stock."));
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-lg rounded-xl shadow-xl p-6">
        <div className="flex justify-between items-start pb-4">
          <div>
            <h1 style={{ ...FONTS.header }} className="text-xl font-semibold text-[#0A0A0A]">
              Issue Book to Member
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Select a book, member, and issue type to complete the transaction.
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
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Select Book</label>
            <select
              className="w-full bg-gray-100 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-black/5"
              value={selectedBook}
              onChange={(e) => setSelectedBook(e.target.value)}
            >
              <option value="">Choose a book</option>
              {booksList.map((book: any) => (
                <option key={book._id} value={book._id}>
                  {book.title} - {book.author}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Select Member</label>
            <select
              className="w-full bg-gray-100 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-black/5"
              value={selectedMember}
              onChange={(e) => setSelectedMember(e.target.value)}
            >
              <option value="">Choose a member</option>
              {membersList.map((member: any) => (
                <option key={member._id} value={member._id}>
                  {member.name} - {member.email}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Issue Type</label>
            <div className="space-y-2">
              <label className="flex items-center gap-2.5 text-sm text-gray-700 cursor-pointer">
                <input
                  type="radio"
                  name="issueType"
                  checked={issueType === "inside"}
                  onChange={() => setIssueType("inside")}
                  className="w-4 h-4 text-black border-gray-300 focus:ring-black"
                />
                Reading Inside Library
              </label>
              {!isReferenceBook && (
                <label className="flex items-center gap-2.5 text-sm text-gray-700 cursor-pointer">
                  <input
                    type="radio"
                    name="issueType"
                    checked={issueType === "home"}
                    onChange={() => setIssueType("home")}
                    className="w-4 h-4 text-black border-gray-300 focus:ring-black"
                  />
                  Taking Home
                </label>
              )}
            </div>
          </div>
          {issueType === "home" && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Number of Days</label>
                <input
                  type="number"
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value))}
                  min={1}
                  className="w-full bg-gray-100 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-black/5"
                />
              </div>
              <p className="text-xs text-gray-500">
                Due Date: <span className="font-medium text-gray-700">
                  {new Date(Date.now() + days * 24 * 60 * 60 * 1000).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).replace(/ /g, '-')}
                </span>
              </p>
            </>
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
            onClick={handleIssue}
            disabled={isLoading || !selectedBook || !selectedMember}
            className="px-4 py-2 rounded-lg bg-black text-white text-sm font-medium hover:bg-gray-800 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? "Issuing..." : "Issue Book"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default IssueBook;