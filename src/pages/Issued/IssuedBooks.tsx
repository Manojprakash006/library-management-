import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FONTS } from "../../uiconstants/constants";
import accept from "../../assets/accept.png"
import IssueBook from '../../components/IssueBook/IssueBook';
import ReturnBook from "../../components/ReturnBook/ReturnBook";
import type { AppDispatch, RootState } from "../../store/store";
import { fetchAllIssues, returnBookIssue } from "../../store/slices/issuedBooksSlice";
import { fetchBooks } from "../../store/slices/booksSlice";
import { fetchMembers } from "../../store/slices/membersSlice";
import toast from "react-hot-toast";
import Loader from "../../components/shared/Loader";

const IssuedBooks: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { issues, isLoading: issuesLoading, error: issuesError } = useSelector((state: RootState) => state.issuedBooks);
  const { books } = useSelector((state: RootState) => state.books);
  const { members } = useSelector((state: RootState) => state.members);
  const [issueModal, setIssueModal] = useState(false);
  const [returnModal, setReturnModal] = useState(false);

  useEffect(() => {
    dispatch(fetchAllIssues());
    dispatch(fetchBooks());
    dispatch(fetchMembers());
  }, [dispatch]);


  const handleReturn = async (id: string) => {
    try {
      await dispatch(returnBookIssue(id)).unwrap();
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

    if (returnDate) {
      return { text: "Returned", isOverdue: false };
    }

    if (dueDate && now > dueDate) {
      const daysOverdue = Math.ceil((now.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24));
      return { text: `Overdue (${daysOverdue} days)`, isOverdue: true };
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

  // Helper to get member name - check both populated object and ID lookup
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

  const isLoading = issuesLoading;
  
  return (
   <>
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-semibold text-lg">Issued Books Management</h2>
        <div className="flex gap-2">
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm"
            onClick={() => setReturnModal(true)}>
            + Return Book
          </button>
          <button className="bg-black text-white px-4 py-2 rounded-lg text-sm"
            onClick={() => setIssueModal(true)}>
            + Issue Book
          </button>
        </div>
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
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Return Time</th>
              <th className="py-3 px-4 text-center">Actions</th>
            </tr>
          </thead>

        {isLoading ? (
          <tbody>
            <tr>
              <td colSpan={9}>
                <Loader text="Loading issued books..." className="min-h-[200px]" />
              </td>
            </tr>
          </tbody>
        ) : issuesError ? (
          <tbody>
            <tr>
              <td colSpan={9} className="py-8 text-center text-red-500">{issuesError}</td>
            </tr>
          </tbody>
        ) : (
        <tbody>
  {booksList.map((issue: any, index: number) => {
    const status = getStatusDisplay(issue);
    const bookTitle = getBookTitle(issue);
    const memberName = getMemberName(issue);

    return (
      <tr key={`${issue._id}-${index}`}>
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
          <span className="border border-[#0000001A] px-2 py-1 rounded text-xs">
            {issue.issueType}
          </span>
        </td>
        <td className="py-3 px-4">
          <span
            className={`px-2 py-1 text-xs rounded-md ${
              status.isOverdue
                ? "bg-[#D4183D] text-white"
                : issue.returnDate ? "bg-gray-200 text-gray-700" : "bg-[#F0FDF4] text-black border border-[#F0FDF4]"
            }`}>
            {status.text}
          </span>
        </td>
        <td className="py-3 px-4">
          {issue.returnDate ? formatTime(issue.returnDate) : "-"}
        </td>
        <td className="py-3 px-4 text-center">
          {!issue.returnDate && issue.status !== "Returned" && (
            <div className="flex flex-col items-center gap-1">
              <button 
                onClick={() => handleReturn(issue._id)}
                disabled={isLoading}
                className="bg-green-500 text-white px-3 py-1 rounded text-xs flex gap-2 disabled:opacity-50">
                <img src={accept} alt="" className="w-4 h-4" />
                Return Book
              </button>
              <span className="text-[10px] text-gray-400">ID: {issue._id?.slice(-6)}</span>
            </div>
          )}
          {(issue.returnDate || issue.status === "Returned") && (
            <span className="text-xs text-gray-500">Returned</span>
          )}
        </td>
      </tr>
    );
  })}
</tbody>
        )}
        </table>
      </div>
     {issuesLoading ? (
       <Loader text="Loading issued books..." className="md:hidden min-h-[200px]" />
     ) : issuesError ? (
       <div className="md:hidden py-8 text-center text-red-500">{issuesError}</div>
     ) : (
       <div className="md:hidden space-y-4">
         {booksList.map((issue: any, index: number) => {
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
                 <div>
                   <span className="text-gray-400">Return Time:</span>
                   <br />
                   {issue.returnDate ? formatTime(issue.returnDate) : "-"}
                 </div>
                 <div>
                   <span className="text-gray-400">Type:</span>
                   <br />
                   {issue.issueType}
                 </div>
                 <div>
                   <span className="text-gray-400">Status:</span>
                   <br />
                   <span
                     className={`font-medium ${
                       status.isOverdue ? "text-red-600" : issue.returnDate ? "text-gray-600" : "text-green-600"
                     }`}  >
                     {status.text}
                   </span>
                 </div>
               </div>

               {!issue.returnDate && issue.status !== "Returned" && (
                 <>
                   <button 
                     onClick={() => handleReturn(issue._id)}
                     disabled={isLoading}
                     className="mt-4 w-full bg-green-500 text-white py-2 rounded-lg text-sm disabled:opacity-50">
                     Return Book
                   </button>
                   <span className="block text-center text-[10px] text-gray-400 mt-1">ID: {issue._id?.slice(-6)}</span>
                 </>
               )}
               {(issue.returnDate || issue.status === "Returned") && (
                 <span className="block text-center text-xs text-gray-500 mt-4">Returned</span>
               )}
             </div>
           );
         })}
       </div>
     )}

    </div>
     {issueModal && (
        <div className="fixed inset-0 z-50" style={{ backgroundColor: 'rgba(0, 0, 0, 0.4)' }}>
          <div className="flex items-center justify-center min-h-screen p-4">
            <div className="bg-white rounded-xl p-6 w-full max-w-lg shadow-lg relative">
              <IssueBook onClose={() => setIssueModal(false)} />
            </div>
          </div>
        </div>
      )}
      {returnModal && (
        <div className="fixed inset-0 z-50" style={{ backgroundColor: 'rgba(0, 0, 0, 0.4)' }}>
          <div className="flex items-center justify-center min-h-screen p-4">
            <div className="bg-white rounded-xl p-6 w-full max-w-lg shadow-lg relative">
              <ReturnBook onClose={() => setReturnModal(false)} />
            </div>
          </div>
        </div>
      )}
   </>
  );
};

export default IssuedBooks;
