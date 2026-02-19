import React from "react";

import email from "../../assets/email.png";
import phone from "../../assets/phone.png";
import date from "../../assets/dateblue.png";
import bookImg from "../../assets/open book.png";
import user from "../../assets/userblue.png";
import deletered from "../../assets/overdue.png";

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

export type Member = {
  id: number;
  name: string;
  email: string;
  phone: string;
  joined: string;
  memberId?: string;
  issuedBooks?: IssuedBook[];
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
  return Math.floor((now.getTime() - due.getTime()) / (1000 * 60 * 60 * 24));
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function fineFor(book: IssuedBook, rate: number): number {
  const days = daysBetween(book.dueDate);
  return days > 0 ? days * rate : 0;
}

const InfoRow = ({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value: string;
}) => (
  <div className="flex flex-col gap-1">
    <span className="flex items-center gap-2 text-[11px] text-gray-400 uppercase">
      <img src={icon} className="h-4 w-4" />
      {label}
    </span>
    <span className="text-sm font-semibold text-gray-900 pl-6">{value}</span>
  </div>
);

const StatCard = ({
  value,
  label,
  color,
}: {
  value: string | number;
  label: string;
  color: string;
}) => (
  <div className="flex-1 flex flex-col items-center justify-center py-3 bg-gray-50 rounded-xl border">
    <span className={`text-xl font-bold ${color}`}>{value}</span>
    <span className="text-[11px] text-gray-400">{label}</span>
  </div>
);

const Viewstaffbook: React.FC<ViewMemberModalProps> = ({
  member,
  onClose,
  finePerDay = FINE_PER_DAY,
}) => {
  const books = member.issuedBooks?.filter((b) => b.status === "Active") || [];

  const atHome = books.filter((b) => b.issueType === "Take Home").length;
  const totalFine = books.reduce((sum, b) => sum + fineFor(b, finePerDay), 0);

  return (
    <div
      className="fixed inset-0 bg-black/40 flex justify-center items-center z-50"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">

        {/* Header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b">
          <img src={user} className="w-10 h-10" />
          <div className="flex-1">
            <p className="font-bold">Member Details</p>
            <p className="text-xs text-gray-400">
              Complete information about member
            </p>
          </div>
          <button onClick={onClose} className="text-gray-500 text-xl">✕</button>
        </div>

        <div className="px-5 py-5 space-y-4">

          {/* Member Info */}
          <div className="bg-[#F5F3FF] p-4 rounded-xl grid grid-cols-2 gap-4 border">
            <InfoRow icon={user} label="Member Name" value={member.name} />
            <InfoRow icon={user} label="Member ID" value={member.memberId || String(member.id)} />
            <InfoRow icon={email} label="Email" value={member.email} />
            <InfoRow icon={phone} label="Phone" value={member.phone} />
            <InfoRow icon={date} label="Member Since" value={member.joined} />
          </div>

          {/* Stats */}
          <div className="flex gap-3">
            <StatCard value={books.length} label="Books Held" color="text-blue-600" />
            <StatCard value={atHome} label="At Home" color="text-orange-500" />
            <StatCard value={`₹${totalFine}`} label="Total Fines" color="text-red-500" />
          </div>

          {/* Books */}
          {books.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <img src={bookImg} className="h-4 w-4" />
                <p className="font-semibold text-sm">Books Currently Held</p>
              </div>

              <div className="flex flex-col gap-3">
                {books.map((book) => {
                  const overdueDays = daysBetween(book.dueDate);
                  const isOverdue = overdueDays > 0;
                  const bookFine = fineFor(book, finePerDay);

                  return (
                    <div
                      key={book.id}
                      className={`p-3 rounded-xl border ${
                        isOverdue ? "bg-red-50 border-red-200" : "bg-gray-50"
                      }`}
                    >
                      <p className="font-semibold">{book.title}</p>
                      <p className="text-xs text-gray-500">{book.author}</p>

                      <div className="grid grid-cols-2 gap-2 text-xs mt-2">
                        <div>
                          Issue Date<br />
                          <b>{formatDate(book.issueDate)}</b>
                        </div>
                        <div>
                          Due Date<br />
                          <b className={isOverdue ? "text-red-500" : ""}>
                            {formatDate(book.dueDate)}
                          </b>
                        </div>
                        <div>
                          Issue Type<br />
                          <b>{book.issueType}</b>
                        </div>
                        <div>
                          Status<br />
                          <b className={isOverdue ? "text-red-500" : "text-green-600"}>
                            {isOverdue ? `${overdueDays} days overdue` : "Active"}
                          </b>
                        </div>
                      </div>

                      {isOverdue && (
                        <div className="mt-2 bg-red-100 px-3 py-1 rounded text-xs flex justify-between">
                          <span>Fine:</span>
                          <span>₹{bookFine}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* No Books */}
          {books.length === 0 && (
            <div className="bg-green-50 border border-green-200 p-3 rounded-xl">
              <p className="font-semibold text-green-700">No Active Issues</p>
              <p className="text-xs text-green-500">
                This member has no books currently checked out.
              </p>
            </div>
          )}

          {/* Total Fine */}
          {totalFine > 0 && (
            <div className="flex justify-between bg-red-50 border border-red-200 p-3 rounded-xl">
              <div className="flex gap-2 items-center text-red-600 font-semibold">
                <img src={deletered} className="h-4 w-4" />
                Total Outstanding Fine
              </div>
              <span className="font-bold text-red-700">₹{totalFine}</span>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Viewstaffbook;
