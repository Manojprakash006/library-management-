import React, { useEffect, useState } from "react";
import { FONTS } from "../../uiconstants/constants";
import accept from "../../assets/accept.png"
import IssueBook from "../../components/IssueBook/IssueBook";

import type { RootState, AppDispatch } from "../../store/store";
import { fetchIssuedBooks, returnBook } from "../../features/issuebooks/thunks";
import { useDispatch, useSelector } from "react-redux";


const IssuedBooks: React.FC = () => {
   const dispatch = useDispatch<AppDispatch>();
const { issuedBooks: books, isLoading } = useSelector(
 (state: RootState) => state.IssueBook);

useEffect(() => {
  dispatch(fetchIssuedBooks());
}, [dispatch]);
   const [issueModal, setIssueModal] = useState(false);

     const handleReturn = async (id: string) => {
  try {
    await dispatch(returnBook(id)).unwrap();
  } catch (error) {
    console.error("Return failed");
  }
};

  return (
   <>
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-semibold text-lg">Issued Books Management</h2>
        <button className="bg-black text-white px-4 py-2 rounded-lg text-sm"
  onClick={() => setIssueModal(true)}>
          + Issue Book
        </button>
      </div>
    <div className="bg-white ">
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm] rounded-xl shadow border border-[#0000001A] ">
          <thead  className="bg-[#F9FAFB] text-gray-600 uppercase text-xs"
                      style={{ ...FONTS.table.header }}>
            <tr className="text-gray-500 text-left ">
              <th className="py-3">Book Title</th>
              <th>Member Name</th>
              <th>Issue Date</th>
              <th>Due Date</th>
              <th>Type</th>
              <th>Status</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>

        <tbody>
{books.map((book) => {
 const mappedBook = {
  _id: book._id,
  title: book.bookTitle || book.title,
  member: book.memberName || book.member,
  issueDate: book.issueDate || book.issueDate || book.createdAt,
  dueDate: book.dueDate || book.returnDate,
  type: book.type,
  status: book.status,
};

  const isOverdue = mappedBook.status?.includes("Overdue");


    return (
<tr key={mappedBook._id}>     
     <td
          className="py-3 font-medium"
          style={{ ...FONTS.Boldtext }}>
          {mappedBook.title}
        </td>

        <td>{mappedBook.member}</td>
{mappedBook.issueDate
  ? new Date(mappedBook.issueDate).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
  : "-"}        <td className={isOverdue ? "text-[#D4183D] font-medium" : ""}>
{mappedBook.dueDate
  ? new Date(mappedBook.dueDate).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
  : "-"}  </td>
        <td>
          <span className="border border-[#0000001A] px-2 py-1 rounded text-xs">
            {mappedBook.type}
          </span>
        </td>
        <td>
          <span
            className={`px-2 py-1 text-xs rounded-md ${
              isOverdue
                ? "bg-[#D4183D] text-white"
                : "bg-[#F0FDF4] text-black border border-[#F0FDF4]"
            }`}  >
            {mappedBook.status}
          </span>
        </td>
        <td className="text-center">
<button
  onClick={() => handleReturn(mappedBook._id)}
  className="bg-green-500 text-white px-3 py-1 rounded text-xs flex gap-2">
                <img src={accept} alt="" className="w-4 h-4" />
            Return
          </button>
        </td>
      </tr>
    );
  })}
</tbody>
        </table>
      </div>
     <div className="md:hidden space-y-4">
 {books.map((book) => {
  const mappedBook = {
    _id: book._id,
    title: book.bookTitle || book.title,
    member: book.memberName || book.member,
    issueDate: book.issueDate,
    dueDate: book.dueDate,
    type: book.type,
    status: book.status,
  };

  const isOverdue = mappedBook.status?.includes("Overdue");
 

    return (
      <div
key={mappedBook._id}       
 className="border rounded-xl p-4 shadow-sm"
      >
        <p className="font-semibold">{mappedBook.title}</p>
        <p className="text-sm text-gray-500">{mappedBook.member}</p>

        <div className="grid grid-cols-2 gap-2 text-xs mt-3">
          <div>
            <span className="text-gray-400">Issue:</span>
            <br />
            {mappedBook.issueDate}
          </div>
          <div>
            <span className="text-gray-400">Due:</span>
            <br />
            <span className={isOverdue ? "text-red-600 font-medium" : ""}>
              {mappedBook.dueDate}
            </span>
          </div>
          <div>
            <span className="text-gray-400">Type:</span>
            <br />
            {mappedBook.type}
          </div>
          <div>
            <span className="text-gray-400">Status:</span>
            <br />
            <span
              className={`font-medium ${
                isOverdue ? "text-red-600" : "text-green-600"
              }`}  >
              {mappedBook.status}
            </span>
          </div>
        </div>

<button
  onClick={() => handleReturn(mappedBook._id)}
  className="mt-4 w-full bg-green-500 text-white py-2 rounded-lg text-sm"
>          Return Book
        </button>
      </div>
    );
  })}
</div>

    </div>
     {issueModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg shadow-lg relative">
            <IssueBook onClose={() => setIssueModal(false)} />
          </div>
        </div>
      )}
   </>
  );
};

export default IssuedBooks;
