import { useState } from "react";
import view from "../../assets/login/view.png";
import accept from "../../assets/accept.png";
import reject from "../../assets/reject.png";
import { FONTS } from "../../uiconstants/constants";
import Pendingbook from "../../components/request/Pendingbook";
import ApproveBook from "../../components/request/Approvebook";

const requests = [
  {
    id: "REQ001",
    book: "To Kill a Mockingbird",
    author: "Harper Lee",
    member: "Arun Kumar",
    memberId: "2026001",
    email: "arun@example.com",
    phone: "+91-9876543210",
    activeIssues: 4,
    requestedOn: "25 Jan 2026",
    status: "Rejected",
    rejectedDate: "27 Jan 2026"
  },
  {
    id: "REQ002",
    book: "Educated",
    author: "Tara Westover",
    member: "Arun Kumar",
    memberId: "2026001",
    email: "arun@example.com",
    phone: "+91-9876543210",
    activeIssues: 4,
    requestedOn: "26 Jan 2026",
    status: "Pending",
  },
  {
    id: "REQ003",
    book: "Clean Code",
    author: "Robert C. Martin",
    member: "Arun Kumar",
    memberId: "2026001",
    email: "arun@example.com",
    phone: "+91-9876543210",
    activeIssues: 4,
    requestedOn: "24 Jan 2026",
    status: "Approved",
  },
];

const BooksRequest = () => {
  const [showPendingbook, setshowPendingbook]=useState(false);
  const[ showApprovebook ,setshowApprovebook]=useState(false);

  return (
    <div className="w-full rounded-xl bg-white p-4 overflow-x-auto">

      {/* Header */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 style={{ ...FONTS.model.header }}>Online Book Requests</h2>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-pink-100 px-3 py-1 text-sm font-medium">
            3 Pending
          </span>
          <button className="rounded-lg bg-black px-4 py-2 text-sm text-white">
            + Issue Book
          </button>
        </div>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-6 border border-gray-200 px-2 py-3 text-sm font-medium text-gray-700">
        <p>Request ID</p>
        <p>Book Title</p>
        <p>Member Name</p>
        <p>Requested On</p>
        <p>Status</p>
        <p className="text-center">Actions</p>
      </div>

      {/* Rows */}
      {requests.map((item, index) => (
        <div
          key={index}
          className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-6 items-start border border-gray-200 py-5 px-2 text-sm gap-3"
        >
          {/* Request ID */}
          <p className="font-medium">{item.id}</p>

          {/* Book */}
          <div>
            <p className="font-semibold">{item.book}</p>
            <p className="text-xs text-gray-500">by {item.author}</p>
          </div>

          {/* Member */}
          <div>
            <p className="font-semibold">
              {item.member}{" "}
              <span className="text-xs text-gray-500">(ID: {item.memberId})</span>
            </p>
            <p className="text-xs text-gray-500">{item.email}</p>
            <p className="text-xs text-gray-500">{item.phone}</p>
            <span className="mt-1 inline-block rounded-full bg-blue-200 px-2 py-0.5 text-xs text-blue-700">
              {item.activeIssues} Active Issues
            </span>
          </div>

          {/* Requested On */}
          <p>{item.requestedOn}</p>

          {/* Status */}
          <div>
            {item.status === "Rejected" && (
              <span className="rounded-full bg-red-500 px-3 py-1 text-xs text-white">
                Rejected
              </span>
            )}

            {item.status === "Pending" && (
              <span className="rounded-full bg-yellow-500 px-3 py-1 text-xs text-white" 
               >
                Pending
              </span>
            )}

            {item.status === "Approved" && (
              <span className="rounded-full bg-green-500 px-3 py-1 text-xs text-white">
                Approved
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="flex justify-start md:justify-center gap-2">
            {item.status === "Pending" && (
              <>
                <button className="rounded-lg border p-2 hover:bg-gray-100">
                  <img src={view} alt="view" className="h-4 w-4" onClick={() => {
                   setshowPendingbook(true);}} />
                </button>

                <button className="rounded-lg bg-green-500 p-2">
                  <img src={accept} alt="accept" className="h-4 w-4" />
                </button>

                <button className="rounded-lg bg-red-500 p-2">
                  <img src={reject} alt="reject" className="h-4 w-4" />
                </button>
              </>
            )}

            {item.status === "Rejected" && (
              <span className="rounded-lg bg-gray-100 px-3 py-1 text-xs border border-gray-200">
                {item.rejectedDate || "27 Jan 2026"}
              </span>
            )}

            {item.status === "Approved" && (
              <span className="rounded-lg bg-gray-100 px-3 py-1 text-xs border border-gray-200"
               onClick={() => {
                   setshowApprovebook(true);}} >
                Processed
              </span>
            )}
          </div>
        </div>
      ))}
      {showPendingbook&&(
        <Pendingbook
        onClose={()=>setshowPendingbook(false)}/>
      )}
      {showApprovebook && <ApproveBook onClose={() => setshowApprovebook(false)} />}

     
    </div>
  );
};

export default BooksRequest;
