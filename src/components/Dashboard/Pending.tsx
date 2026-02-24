import { useState } from "react";

import pending from "../../assets/Admin icon.png";
import bookk from "../../assets/open book.png";
import users from "../../assets/users.png";
import view from "../../assets/login/view.png";
import accept from "../../assets/accept.png"
import reject from "../../assets/reject.png"
import books from "../../assets/books.png"
import edit from "../../assets/edit.png"
import location from "../../assets/location.png"
import Editmember from "./QuickAction/Editmember";
import { FONTS } from '../../uiconstants/constants';
import ViewMemberModal from "../../components/members/ViewMember";
 import Pendingbook from "../request/Pendingbook";
import ApproveBookRequest from "../../components/Dashboard/QuickAction/Approverequest";
import DeclineRentalRequest from "./QuickAction/Rejectbook";


const filters = [
  { id: 1, label: "By Request", icon: bookk },
  { id: 2, label: "By Member", icon: users },
];

const pendingRequests = [
  {
    id: 1,
    name: "Arun Kumar",
    email: "arun@example.com",
    phone: "+91-9876543210",
    memberId: "2026001",
    memberSince: "Jun 15, 2023",
    oldestRequest: "2 days ago",
    currentlyBorrowed: 4,
    totalBorrowingHistory: 7,
    requests: 2,
    activeIssues: 4,
    books: [
      {
        id: 1,
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        rack: "Rack 01",
        requestedAgo: "2d ago",
        status: "Available"
      },
      {
        id: 2,
        title: "Educated",
        author: "Tara Westover",
        rack: "Rack 02",
        requestedAgo: "Yesterday",
        status: "Available"
      }
    ]
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya@example.com",
    phone: "+91-9876543211",
    memberId: "2026002",
    memberSince: "Jul 20, 2023",
    oldestRequest: "1 day ago",
    currentlyBorrowed: 2,
    totalBorrowingHistory: 5,
    requests: 1,
    activeIssues: 1,
    books: [
      {
        id: 1,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        rack: "Rack 03",
        requestedAgo: "1d ago",
        status: "Available"
      }
    ]
  },
];

export const Pending = () => {
  const [activeFilter, setActiveFilter] = useState<number>(2); 
const [selectedMember, setSelectedMember] = useState<any>(null);
const [viewMember, setViewMember] = useState<any | null>(null);
const [showApproveBookRequest, setApproveBookRequest] = useState<any | null>(null);
const [showDeclineRentalRequest, setDeclineRentalRequest] = useState<any | null>(null);
const [showEditmember, setEditmember] = useState(false);
  const [showPendingbook, setshowPendingbook]=useState(false);

  return (
    <div className="w-full rounded-xl border border-[#FFF085] bg-white p-4">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <img src={pending} alt="" className="h-5 w-5" />
          <p style={{ ...FONTS.model.subheader }}>Pending Requests (4)</p>
        </div>
         <div className="inline-flex rounded-full bg-gray-100 p-1">
      {filters.map((filter) => {
        const isActive = activeFilter === filter.id;
        return (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(filter.id)}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium transition-all
              ${
                isActive
                  ? "bg-black text-white shadow"
                  : "text-gray-600 hover:text-gray-900" }`}>
            <img
              src={filter.icon}
              alt=""
              className={`h-4 w-4 ${
                isActive ? "invert" : "opacity-70" }`}/>
            {filter.label}
          </button>
        );
      })}
    </div>
      </div>
      <div className="flex flex-col gap-4">
        {pendingRequests.map((user) => (
          <div
            key={user.id}
            className="rounded-lg border border-gray-200 bg-[#FAF5FF] p-4 shadow-sm" >
            <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-purple-400 to-pink-400 text-lg font-semibold text-white">
                  {user.name.charAt(0)}
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between ">
                    <p className="text-sm font-semibold text-[#312C85]" style={{...FONTS.dashboard.header}}>
                      {user.name}
                    </p>
                   <div className=" flex-col justify-between gap-4" style={{...FONTS.smalltext}} >
                     <span className="text-xs text-gray-500 border rounded-md border-[#DAB2FF] pl-2 pr-2">
                      ID: {user.memberId}
                    </span>
                    <span className="rounded-md bg-yellow-100 px-2 py-0.5 text-xs font-medium text-yellow-700">
                      {user.requests} Requests
                    </span>
                    <span className="rounded-md bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
                      {user.activeIssues} Active Issues
                    </span>
                   </div>
                  </div>
                  <div className="flex flex-wrap gap-4  text-gray-600 mt-4" style={{...FONTS.smalltext}}>
                    <span>{user.email}</span>
                    <span className="hidden sm:inline">•</span>
                    <span>{user.phone}</span>
                  </div>
                  <div className="flex flex-wrap gap-4  text-gray-600"style={{...FONTS.smalltext}}>
                    <span>Member since {user.memberSince}</span>
                    <span className="hidden sm:inline">•</span>
                    <span>Oldest request: {user.oldestRequest}</span>
                  </div>
                  <div className="flex flex-wrap gap-4  text-gray-600"style={{...FONTS.smalltext}}>
                    <span>Currently borrowed: {user.currentlyBorrowed} book(s)</span>
                    <span className="hidden sm:inline">•</span>
                    <span>Total borrowing history: {user.totalBorrowingHistory} book(s)</span>
                  </div>
                </div>
              </div>
            </div>
            <div className=" pt-4">
              <div className="mb-3 flex items-center gap-2">
                <img src={books} alt="" className="h-4 w-4" />
                <p className=" text-gray-700" style={{...FONTS.dashboard.subheader}}>Requested Books:</p>
              </div>
              <div className="flex flex-col gap-3">
                {user.books.map((book) => (
                  <div
                    key={book.id}
                    className="flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex flex-1 items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-white">
                        <img src={bookk} alt="" className="h-5 w-5" />

                      </div>
                      <div className="flex-1 ">
                        <p className="text-sm font-semibold text-gray-800" style={{...FONTS.dashboard.subheader}}>{book.title}</p>
                       <div className="flex gap-3 mt-2">
                         <p className="text-xs text-gray-600" style={{...FONTS.smalltext}}>by {book.author}</p>

                      <div className="flex items-center">
                        <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700 ">
                          {book.status}
                        </span>
                       </div>
                      </div>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-gray-500" style={{...FONTS.smalltext}}>
                          <span className="flex items-center gap-1">
                            <img src={location} alt="" className="w-4 h-4" />
                            {book.rack}
                          </span>
                          <span>•</span>
                          <span>{book.requestedAgo}</span>
                        </div>
                      </div>                      
                    </div>
                    <div className="flex gap-2">
                      <button 
                      onClick={() => {
                   setshowPendingbook(true);}}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-300 bg-white hover:bg-gray-50">
                        <img src={view} alt="" className="h-4 w-4 text-gray-600"/>
                      </button>
                      <button 
                      onClick={() => {
                   setApproveBookRequest(true);}}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#00A63E] hover:bg-green-600">
                        <img src={accept} alt="" className="h-4 w-4"/>
                      </button>
                      <button
                       onClick={() => {
                   setDeclineRentalRequest(true);}}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D4183D] hover:bg-red-600">
                        <img src={reject} alt="" className="h-4 w-4"/>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
              <div className="flex gap-2 sm:ml-auto border-t mt-4 justify-end pt-4  border-[#E9D4FF]" style={{...FONTS.navbar}}>
              <button
 onClick={() => {
  const mappedMember = {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    memberId: user.memberId,
    joined: user.memberSince,
    issuedBooks: user.books.map((b) => ({
      id: b.id,
      title: b.title,
      author: b.author,
      rack: b.rack,
      issueDate: "2024-02-01",
      dueDate: "2024-02-10",
      issueType: "Take Home",
      status: "Active",
    })),
  };

  setSelectedMember(mappedMember);
  setEditmember(true);
}}
  className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
>
  <span className="flex items-center gap-1">
    <img src={edit} alt="" className="h-4 w-4" />
    Edit
  </span>
</button>
<button
  onClick={() => {
    const mappedMember = {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      memberId: user.memberId,
      joined: user.memberSince,
      issuedBooks: user.books.map((b) => ({
        id: b.id,
        title: b.title,
        author: b.author,
        rack: b.rack,
        issueDate: "2024-02-01",
        dueDate: "2024-02-10",
        issueType: "Take Home",
        status: "Active",
      })),
    };

    setViewMember(mappedMember);
  }}
  className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
>
  <span className="flex items-center gap-1">
    <img src={view} alt="" className="h-4 w-4" />
    View Profile
  </span>
</button>
              </div>
          </div>
        ))}
      </div>
      
  {showEditmember && selectedMember && (
  < Editmember
    onClose={() => setEditmember(false)}
    member={selectedMember}
  />
)}     
{viewMember && (
        <ViewMemberModal
          member={viewMember}
          onClose={() => setViewMember(null)}
          finePerDay={5}
        />
      )}
      {showPendingbook&&(
        <Pendingbook
        onClose={()=>setshowPendingbook(false)}/>
      )}
      {showApproveBookRequest &&(
        <ApproveBookRequest
        onClose={()=>setApproveBookRequest(false)}/>
      )}
      {showDeclineRentalRequest &&(
        <DeclineRentalRequest
        onClose={()=>setDeclineRentalRequest(false)}/>
      )}
    </div>
  );
};