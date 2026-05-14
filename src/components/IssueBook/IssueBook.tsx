import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FONTS } from "../../uiconstants/constants";
import type { AppDispatch, RootState } from "../../store/store";
import { fetchBooks, fetchMembers, issueBook } from "../../store/slices/dashboardSlice";
import { fetchBookCopies } from "../../store/slices/booksSlice";
import { fetchAllIssues } from "../../store/slices/issuedBooksSlice";
import toast from "react-hot-toast";

type IssueCardProps = {
  onClose: () => void;
  currentPage?: number;
  limit?: number;
  status?: string;
};

const IssueBook: React.FC<IssueCardProps> = ({ onClose, currentPage = 1, limit = 10, status = 'active' }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { books, members, isLoading } = useSelector((state: RootState) => state.dashboard);

  const [searchBook, setSearchBook] = useState<string>("");
  const [selectedBooks, setSelectedBooks] = useState<any[]>([]);
  const [selectedMemberId, setSelectedMemberId] = useState<string>("");
  const [issueType, setIssueType] = useState<"inside" | "home">("home");
  const [days, setDays] = useState<number>(7);
  const [memberSearch, setMemberSearch] = useState("");
  const [bookSearch, setBookSearch] = useState("");
  const [errors, setErrors] = useState<{
    member?: string;
    books?: string;
  }>({});

  const rawBooks = books || [];

  // Flatten and filter books
  const booksList = React.useMemo(() => {
    const flattened = (Array.isArray(rawBooks) && rawBooks.length > 0 && 'books' in rawBooks[0])
      ? rawBooks.flatMap((rack: any) => rack.books || [])
      : rawBooks;

    return flattened.filter((b: any) =>
      b.title?.toLowerCase().includes(bookSearch.toLowerCase()) ||
      b.bookId?.toLowerCase().includes(bookSearch.toLowerCase()) ||
      b.isbn?.toLowerCase().includes(bookSearch.toLowerCase()) ||
      b.author?.toLowerCase().includes(bookSearch.toLowerCase())
    );
  }, [rawBooks, bookSearch]);

  const membersList = React.useMemo(() => {
    return (members || []).filter((m: any) =>
      m.name?.toLowerCase().includes(memberSearch.toLowerCase()) ||
      m.memberId?.toLowerCase().includes(memberSearch.toLowerCase())
    );
  }, [members, memberSearch]);

  // Auto-select member if only one result
  useEffect(() => {
    if (membersList.length === 1 && memberSearch.trim() !== "") {
      setSelectedMemberId(membersList[0]._id);
    }
  }, [memberSearch, membersList]);

  // Auto-select book if only one result
  useEffect(() => {
    if (booksList.length === 1 && bookSearch.trim() !== "") {
      setSearchBook(booksList[0]._id);
    }
  }, [bookSearch, booksList]);

  const { issues } = useSelector((state: RootState) => state.issuedBooks);

  const selectedMember = (members || []).find((m: any) => m._id === selectedMemberId);

  // Calculate only books taken home for the limit
  const homeBooksHeld = React.useMemo(() => {
    if (!selectedMemberId || !issues) return 0;
    return issues.filter((issue: any) =>
      (issue.memberId === selectedMemberId || (typeof issue.member === 'object' && issue.member?._id === selectedMemberId)) &&
      !issue.returnDate &&
      issue.issueType === "Taking Home"
    ).length;
  }, [issues, selectedMemberId]);

  const maxAllowed = 5;
  const remainingSlots = issueType === "home" ? (maxAllowed - homeBooksHeld) : 999;

  useEffect(() => {
    dispatch(fetchBooks({ limit: 1000 })); // Fetch more books for selection
    dispatch(fetchMembers({ limit: 1000 })); // Fetch more members for selection
    dispatch(fetchAllIssues({ page: currentPage, limit, status }));
  }, [dispatch, currentPage, limit, status]);

  const handleAddBook = (bookId: string) => {
    if (!bookId) return;

    // Only apply limit if taking home
    if (issueType === "home" && (selectedBooks.length + homeBooksHeld) >= maxAllowed) {
      toast.error(`Member already has ${homeBooksHeld} books at home. Max limit for Taking Home is ${maxAllowed}.`);
      return;
    }

    if (selectedBooks.find(b => b._id === bookId)) {
      toast.error("Book already added to basket");
      return;
    }

    const book = booksList.find((b: any) => b._id === bookId);
    if (book) {
      if (book.bookType === "Reference Book" && issueType === "home") {
        toast.error("Reference books can only be read inside library");
        return;
      }
      
      // Fetch copies for this book
      dispatch(fetchBookCopies(book._id)).then((action: any) => {
        const copies = action.payload || [];
        const availableCopy = copies.find((c: any) => c.status === "available");
        
        setSelectedBooks([...selectedBooks, { 
          ...book, 
          copies: copies,
          selectedCopy: availableCopy ? availableCopy.copyNumber : null 
        }]);
      });
      
      setSearchBook("");
    }
  };

  const handleRemoveBook = (bookId: string) => {
    setSelectedBooks(selectedBooks.filter(b => b._id !== bookId));
  };

  const handleIssue = async () => {
    const newErrors: any = {};
    if (!selectedMemberId) newErrors.member = "Please select a member";
    if (selectedBooks.length === 0) newErrors.books = "Please add at least one book to the basket";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error("Please select a member and add books", { id: "issue-val" });
      return;
    }

    try {
      // Loop through all selected books and issue them
      for (const item of selectedBooks) {
        if (!item.selectedCopy) {
          toast.error(`Please select an available copy for ${item.title}`);
          return;
        }

        const payload: any = {
          bookId: item._id,
          copyNumber: item.selectedCopy,
          memberId: selectedMemberId,
          issueType: issueType === "home" ? "Taking Home" : "Reading Inside Library",
        };

        if (issueType === "home") {
          payload.numberOfDays = days;
        }

        await dispatch(issueBook(payload)).unwrap();
      }

      await dispatch(fetchBooks({ limit: 1000 }));
      await dispatch(fetchMembers({ limit: 1000 }));
      await dispatch(fetchAllIssues({ page: currentPage, limit, status }));

      toast.success(`${selectedBooks.length} book(s) issued successfully`);
      onClose();
    } catch (error: any) {
      console.error("Failed to issue books:", error);
      toast.error(typeof error === 'string' ? error : (error?.message || "Failed to issue some books. Check stock."));
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex justify-between items-start px-6 py-5 border-b border-gray-100">
          <div>
            <h1 style={{ ...FONTS.Boldtext }} className="text-xl font-bold text-gray-900">
              Bulk Issue Books
            </h1>
            <p className="text-xs text-gray-400 mt-1 uppercase font-bold tracking-tight">
              {issueType === "home" ? `Take Home Limit: 5 books (${homeBooksHeld} held)` : "Reading Inside: No Limit"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5 space-y-6 custom-scrollbar">
          {/* Member Selection */}
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Step 1: Select Member</label>
            <input
              type="text"
              placeholder="Search member ID or name..."
              value={memberSearch}
              onChange={(e) => setMemberSearch(e.target.value)}
              className={`w-full bg-white border rounded-xl px-4 py-2 text-xs outline-none transition-all mb-1 ${errors.member ? 'border-red-500 bg-red-50' : 'border-gray-200 focus:border-indigo-400'}`}
            />
            <select
              className={`w-full bg-gray-50 border rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none transition-all ${errors.member ? 'border-red-500 bg-red-50' : 'border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10'}`}
              value={selectedMemberId}
              onChange={(e) => {
                setSelectedMemberId(e.target.value);
                setSelectedBooks([]); // Reset basket when member changes
                setErrors(prev => ({ ...prev, member: undefined }));
              }}
            >
              <option value="">Choose a member</option>
              {membersList.map((member: any) => (
                <option key={member._id} value={member._id}>
                  {member.memberId} - {member.name} ({member.booksHeld || 0} total held)
                </option>
              ))}
            </select>
            {errors.member && (
              <p className="text-red-500 text-[10px] font-bold mt-1 uppercase">{errors.member}</p>
            )}
            {selectedMember && (
              <div className="flex items-center justify-between px-1">
                {issueType === "home" ? (
                  <p className="text-xs text-indigo-600 font-semibold italic">
                    Books at Home: {homeBooksHeld} | Available for Home: {Math.max(0, 5 - homeBooksHeld)}
                  </p>
                ) : (
                  <p className="text-xs text-green-600 font-semibold italic">Reading Inside: Unlimited</p>
                )}
              </div>
            )}
          </div>

          {/* Issue Type & Days */}
          {selectedMemberId && (
            <div className="grid grid-cols-2 gap-4 bg-indigo-50/50 p-4 rounded-xl border border-indigo-100 animate-in fade-in slide-in-from-top-2 duration-300">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">Issue Type</label>
                <select
                  className="w-full bg-white border border-indigo-100 rounded-lg px-3 py-2 text-sm text-gray-900 outline-none"
                  value={issueType}
                  onChange={(e) => setIssueType(e.target.value as any)}
                >
                  <option value="home">Taking Home</option>
                  <option value="inside">Reading Inside</option>
                </select>
              </div>

              {issueType === "home" && (
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">Duration (Days)</label>
                  <input
                    type="number"
                    value={days}
                    onChange={(e) => setDays(Number(e.target.value))}
                    min={1}
                    className="w-full bg-white border border-indigo-100 rounded-lg px-3 py-2 text-sm text-gray-900 outline-none"
                  />
                </div>
              )}
            </div>
          )}

          {/* Book Selection & Basket */}
          {selectedMemberId && (
            <div className="space-y-4 animate-in fade-in duration-500 delay-150">
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Step 2: Add Books to Basket ({selectedBooks.length}/{issueType === "home" ? remainingSlots : "∞"})</label>
                <input
                  type="text"
                  placeholder="Search book title or ID..."
                  value={bookSearch}
                  onChange={(e) => setBookSearch(e.target.value)}
                  className={`w-full bg-white border rounded-xl px-4 py-2 text-xs outline-none transition-all mb-1 ${errors.books ? 'border-red-500 bg-red-50' : 'border-gray-200 focus:border-indigo-400'}`}
                />
                <div className="flex flex-col sm:flex-row gap-2 items-end">
                  <div className="flex-1 w-full space-y-1">
                    <select
                      className={`w-full bg-gray-50 border rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none transition-all appearance-none cursor-pointer ${errors.books ? 'border-red-500 bg-red-50' : 'border-gray-200 focus:border-[#4F39F6]'}`}
                      value={searchBook}
                      onChange={(e) => {
                        setSearchBook(e.target.value);
                        setErrors(prev => ({ ...prev, books: undefined }));
                      }}
                    >
                      <option value="">Search and pick a book</option>
                      {booksList.map((book: any) => {
                        const isAvailable = (book.available !== undefined ? book.available > 0 : book.status === "Available");
                        return (
                          <option key={book._id} value={book._id} disabled={!isAvailable}>
                            {book.title} — {isAvailable ? `In Stock (${book.available || 1})` : `Out of Stock`}
                          </option>
                        );
                      })}
                    </select>
                  </div>
                  <button
                    onClick={() => handleAddBook(searchBook)}
                    disabled={!searchBook || selectedBooks.length >= remainingSlots}
                    className="w-full sm:w-auto bg-[#4F39F6] text-white px-8 py-3 rounded-xl font-bold text-sm hover:bg-[#3D2AD1] disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed transition-all shadow-lg shadow-indigo-100 active:scale-95 h-[48px] flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <span className="text-lg leading-none">+</span> Add Book
                  </button>
                </div>
              </div>

              {/* Basket View */}
              <div className="space-y-3">
                {selectedBooks.map((item, index) => (
                  <div key={`${item._id}-${index}`} className="flex flex-col bg-white border border-gray-100 p-3 rounded-xl shadow-sm hover:border-indigo-200 group transition-all animate-in zoom-in-95 duration-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 overflow-hidden">
                        <div className="w-8 h-10 bg-gray-50 rounded flex items-center justify-center shrink-0">
                          <svg className="w-4 h-4 text-gray-300" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21l-8-18h16l-8 18z" /></svg>
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-sm text-gray-900 truncate">{item.title}</p>
                          <p className="text-[10px] text-gray-400 font-medium uppercase">{item.author}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveBook(item._id)}
                        className="p-1.5 rounded-full text-gray-300 hover:text-red-500 hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                    
                    {/* Copy Selection */}
                    <div className="mt-3 pt-3 border-t border-gray-50">
                      <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Select Copy (Accession No.)</label>
                      <select
                        className="w-full bg-gray-50 border border-gray-100 rounded-lg px-2 py-1.5 text-xs text-gray-700 outline-none focus:border-indigo-300"
                        value={item.selectedCopy || ""}
                        onChange={(e) => {
                          const updated = [...selectedBooks];
                          updated[index] = { ...updated[index], selectedCopy: e.target.value };
                          setSelectedBooks(updated);
                        }}
                      >
                        <option value="">Choose a copy</option>
                        {(item.copies || []).map((copy: any) => (
                          <option key={copy.copyNumber} value={copy.copyNumber} disabled={copy.status !== 'available'}>
                            {copy.copyNumber} — {copy.status === 'available' ? `Available (${copy.condition || 'Good'})` : `Occupied (${copy.status})`}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}

                {errors.books && (
                  <p className="text-red-500 text-[10px] font-bold mt-2 uppercase text-center">{errors.books}</p>
                )}
                {selectedBooks.length === 0 && (
                  <div className="border border-dashed border-gray-200 rounded-xl py-8 flex flex-col items-center justify-center opacity-40">
                    <svg className="w-8 h-8 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                    <p className="text-xs font-bold uppercase tracking-wider">Basket Empty</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-5 border-t border-gray-100 bg-gray-50/50 rounded-b-2xl">
          <div className="flex justify-between items-center gap-4">
            <div className="hidden sm:block">
              {selectedBooks.length > 0 && (
                <p className="text-xs text-gray-500 font-bold uppercase tracking-tight">
                  Total: {selectedBooks.length} book{selectedBooks.length > 1 ? 's' : ''} to issue
                </p>
              )}
            </div>
            <div className="flex gap-3 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl border border-gray-300 text-sm font-bold text-gray-700 hover:bg-gray-100 transition-all font-inter"
              >
                Cancel
              </button>
              <button
                onClick={handleIssue}
                disabled={isLoading || selectedBooks.length === 0}
                className="flex-2 sm:flex-none px-8 py-2.5 rounded-xl bg-[#4F39F6] text-white text-sm font-bold hover:bg-[#3D2AD1] disabled:bg-gray-200 disabled:cursor-not-allowed transition-all shadow-xl shadow-indigo-100 font-inter"
              >
                {isLoading ? "Processing..." : `Issue ${selectedBooks.length > 0 ? selectedBooks.length : ''} Book${selectedBooks.length > 1 ? 's' : ''}`}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IssueBook;