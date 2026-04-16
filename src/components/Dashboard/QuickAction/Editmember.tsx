import React from "react";
import email from "../../../assets/email.png";
import phone from "../../../assets/phone.png";
import date from "../../../assets/date.png";
import user from "../../../assets/userblue.png";
import book from "../../../assets/Book.png";
import deletered from "../../../assets/ISBN.png";
import type { Member } from "../../../types/Types";

export type IssuedBook = {
  id: number;
  title: string;
  author: string;
  rack: string;
  issueDate: string; 
  dueDate: string;  
  issueType: "Take Home" | "In Library";
  status: "Active" | "Returned";
};

type ViewMemberModalProps = {
  member: Member;
  onClose: () => void;
  finePerDay?: number;    
};

const FINE_PER_DAY = 5;

function daysBetween(dateStr: string): number {
  const due = new Date(dateStr);
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  due.setHours(0, 0, 0, 0);
  const diff = Math.floor((now.getTime() - due.getTime()) / (1000 * 60 * 60 * 24));
  return diff; // positive = overdue
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function fineFor(book: IssuedBook, ratePerDay: number): number {
  const days = daysBetween(book.dueDate);
  return days > 0 ? days * ratePerDay : 0;
}

const InfoRow: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string;
}> = ({ icon, label, value }) => (
  <div className="flex flex-col gap-0.5">
    <span className="flex items-center gap-1.5 text-[11px] text-gray-400 font-medium uppercase tracking-wide">
      {icon}
      {label}
    </span>
    <span className="text-sm font-semibold text-gray-900 pl-5">{value}</span>
  </div>
);

const StatCard: React.FC<{
  value: number | string;
  label: string;
  accent?: string;
}> = ({ value, label, accent = "text-gray-900" }) => (
  <div className="flex-1 flex flex-col items-center justify-center py-3 bg-gray-50 rounded-xl border border-gray-100">
    <span className={`text-xl font-bold ${accent}`}>{value}</span>
    <span className="text-[11px] text-gray-400 mt-0.5 text-center">{label}</span>
  </div>
);

const Editmember: React.FC<ViewMemberModalProps> = ({
  member,
  onClose,
  finePerDay = FINE_PER_DAY,
}) => {
  // Use borrowingHistory from API
  const books = (member.borrowingHistory || member.issuedBooks || [])
    .filter((b: any) => b.status === "Active" || !b.returnDate);

  const atHome = books.filter((b: any) => b.issueType === "Take Home" || b.issueLocation === "Home").length;
  const totalFine = books.reduce((sum: number, b: any) => sum + fineFor(b, finePerDay), 0);
  const overallOutstanding = totalFine;
  const joinedDate = member.membershipDate || member.joined || member.memberSince || member.createdAt;

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto scrollbar-hide shadow-2xl flex flex-col">

        <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100 sticky top-0 bg-white z-10 rounded-t-2xl">
          <div className="w-10 h-10 rounded-xl bg-[#4F39F6] flex items-center justify-center shrink-0">
            
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v1h20v-1c0-3.3-6.7-5-10-5z" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-base text-gray-900"> EditMember Details</p>
            <p className="text-xs text-gray-400 mt-0.5 truncate">
              Complete information about member and their issued books
            </p>
          </div>
          <button
            onClick={onClose}
            className="ml-auto p-1.5 rounded-lg hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-600 shrink-0"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="px-5 py-5 space-y-4">

          <div className="bg-[#F5F3FF] rounded-xl px-4 py-4 border border-indigo-100 grid grid-cols-2 gap-x-6 gap-y-3">
            <InfoRow
              icon={
                <img src={user} alt="" className="h-4 w-4" />
              }
              label="Member Name"
              value={member.name}
            />
            <InfoRow
              icon={
                <img src={user} alt="" className="h-4 w-4" />
              }
              label="Member Id"
              value={member.memberId || member._id}
            />
            <InfoRow
              icon={
                <img src={email} alt="" className="h-4 w-4" />
              }
              label="Email"
              value={member.email}
            />
            <InfoRow
              icon={
                <img src={phone} alt="" className="h-4 w-4" />
              }
              label="Phone"
              value={member.phoneNumber || member.phone || '-'}
            />
            <InfoRow
              icon={
                <img src={date} alt="" className="h-4 w-4" />
              }
              label="Member Since"
              value={joinedDate ? new Date(joinedDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '-'}
            />
          </div>

          <div className="flex gap-3">
            <StatCard value={books.length} label="Books Held"  accent={"text-[#155DFC]"} />
            <StatCard value={atHome} label="At Home" accent={atHome > 0 ? "text-orange-500" : "text-gray-900"} />
            <StatCard
              value={`₹${totalFine}`}
              label="Total Fines"
              accent={totalFine > 0 ? "text-[#FB2C36]" : "text-gray-900"}
            />
          </div>

          {books.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
             
                <img src={book} alt="" className="w-4 h-4" />
                <p className="font-semibold text-sm text-gray-900">Books Currently Held by Member</p>
              </div>

              <div className="flex flex-col gap-3">
                {books.map((book, index) => {
                  const overdueDays = daysBetween(book.dueDate);
                  const isOverdue = overdueDays > 0;
                  const bookFine = fineFor(book, finePerDay);

                  return (
                    <div
                      key={book._id || book.id || index}
                      className={`rounded-xl border px-4 py-3 ${
                        isOverdue
                          ? "bg-red-50 border-red-200"
                          : "bg-gray-50 border-gray-100"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-medium text-gray-500">
                            ID: <span className="text-[#4F39F6] font-semibold">{book.id}</span>
                          </span>
                          <span className="text-xs text-gray-400">Rack {book.rack}</span>
                          {isOverdue && (
                            <span className="inline-flex items-center gap-1 bg-[#FB2C36] text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
                              ⚠ Overdue
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="font-semibold text-sm text-gray-900">{book.title}</p>
                      <p className="text-xs text-gray-500 mb-2">{book.author}</p>

                      <div className="grid grid-cols-2 gap-x-4 text-xs mt-1">
                        <div>
                          <span className="text-gray-400">Issue Date:</span>
                          <br />
                          <span className="font-medium text-gray-700">{formatDate(book.issueDate)}</span>
                        </div>
                        <div>
                          <span className="text-gray-400">Due Date:</span>
                          <br />
                          <span className={`font-medium ${isOverdue ? "text-[#FB2C36]" : "text-gray-700"}`}>
                            {formatDate(book.dueDate)}
                          </span>
                        </div>
                        <div className="mt-1.5">
                          <span className="text-gray-400">Issue Type:</span>
                          <br />
                          <span className="font-medium text-gray-700">{book.issueType}</span>
                        </div>
                        <div className="mt-1.5">
                          <span className="text-gray-400">Status:</span>
                          <br />
                          <span className={`font-semibold ${isOverdue ? "text-[#FB2C36]" : "text-emerald-600"}`}>
                            {isOverdue ? `${overdueDays} day${overdueDays > 1 ? "s" : ""} overdue` : "Active"}
                          </span>
                        </div>
                      </div>

                      {isOverdue && bookFine > 0 && (
                        <div className="mt-2.5 flex items-center justify-between bg-red-100 rounded-lg px-3 py-1.5 text-xs">
                          <span className="text-red-600 font-medium">Fine Amount:</span>
                          <span className="text-red-700 font-semibold">
                            ₹{bookFine} ({overdueDays} day{overdueDays > 1 ? "s" : ""} × ₹{finePerDay}/day)
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {books.length === 0 && (
            <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-emerald-700">No Active Issues</p>
                <p className="text-xs text-emerald-500 mt-0.5">
                  This member has no books currently checked out.
                </p>
              </div>
            </div>
          )}
          {overallOutstanding > 0 && (
            <div className="flex items-center justify-between bg-red-50 border border-red-200 rounded-xl px-4 py-3 mt-1">
              <div className="flex items-center gap-2 text-sm font-semibold text-red-600">
                <img src={deletered} alt="" className="w-4 h-4" />
                Total Outstanding Fine:
              </div>
              <span className="text-red-700 font-bold text-sm">₹{overallOutstanding}</span>
            </div>
          )}
           
           <div className="flex gap-3 px-5 py-4 border border-gray-200">
          <button onClick={onClose} className="flex-1 border rounded-lg py-2">
            Cancel
          </button>
          <button className="flex-1 bg-green-500 text-white rounded-lg py-2">
            Save Changes
          </button>
        </div>


        </div>
      </div>
    </div>
  );
};

export default Editmember;