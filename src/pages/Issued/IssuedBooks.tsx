import React, { useState } from "react";
import { FONTS } from "../../uiconstants/constants";
import accept from "../../assets/accept.png"
import IssueBook from "../../components/IssueBook/IssueBook";



const IssuedBooks: React.FC = () => {
    const books = [
    {
      id: 1,
      title: "Operating Systems",
      member: "Arun Kumar",
      issueDate: "15 Jan 2026",
      dueDate: "29 Jan 2026",
      type: "Take Home",
      status: "Active (10 days left)",
    },
    {
      id: 2,
      title: "Introduction to Algorithms",
      member: "Arun Kumar",
      issueDate: "20 Jan 2026",
      dueDate: "03 Feb 2026",
      type: "Take Home",
      status: "Overdue (8 days)",
    },

  ];
   const [issueModal, setIssueModal] = useState(false);
  return (
   <>
     {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-semibold text-lg">Issued Books Management</h2>
        <button className="bg-black text-white px-4 py-2 rounded-lg text-sm"
     onClick={() => setIssueModal(true)}
        >
          + Issue Book
        </button>
      </div>
    <div className="bg-white ">
      {/* Desktop Table */}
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
    const isOverdue = book.status.includes("Overdue");

    return (
      <tr key={book.id}>
        <td
          className="py-3 font-medium"
          style={{ ...FONTS.Boldtext }}
        >
          {book.title}
        </td>

        <td>{book.member}</td>
        <td>{book.issueDate}</td>

        {/* Due Date */}
        <td className={isOverdue ? "text-[#D4183D] font-medium" : ""}>
          {book.dueDate}
        </td>

        <td>
          <span className="border border-[#0000001A] px-2 py-1 rounded text-xs">
            {book.type}
          </span>
        </td>

        {/* Status */}
        <td>
          <span
            className={`px-2 py-1 text-xs rounded-md ${
              isOverdue
                ? "bg-[#D4183D] text-white"
                : "bg-[#F0FDF4] text-black border border-[#F0FDF4]"
            }`}
          >
            {book.status}
          </span>
        </td>

        <td className="text-center">
          <button className="bg-green-500 text-white px-3 py-1 rounded text-xs flex gap-2">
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

      {/* Mobile Card Layout */}
     <div className="md:hidden space-y-4">
  {books.map((book) => {
    const isOverdue = book.status.includes("Overdue");

    return (
      <div
        key={book.id}
        className="border rounded-xl p-4 shadow-sm"
      >
        <p className="font-semibold">{book.title}</p>
        <p className="text-sm text-gray-500">{book.member}</p>

        <div className="grid grid-cols-2 gap-2 text-xs mt-3">
          <div>
            <span className="text-gray-400">Issue:</span>
            <br />
            {book.issueDate}
          </div>

          <div>
            <span className="text-gray-400">Due:</span>
            <br />
            <span className={isOverdue ? "text-red-600 font-medium" : ""}>
              {book.dueDate}
            </span>
          </div>

          <div>
            <span className="text-gray-400">Type:</span>
            <br />
            {book.type}
          </div>

          <div>
            <span className="text-gray-400">Status:</span>
            <br />
            <span
              className={`font-medium ${
                isOverdue ? "text-red-600" : "text-green-600"
              }`}
            >
              {book.status}
            </span>
          </div>
        </div>

        <button className="mt-4 w-full bg-green-500 text-white py-2 rounded-lg text-sm">
          Return Book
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
