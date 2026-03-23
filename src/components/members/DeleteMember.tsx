import React, { useState } from "react";
import deletei from "../../assets/deletewhite.png"
import user from "../../assets/userblue.png"
import deletered from "../../assets/overdue.png"
import { FONTS } from "../../uiconstants/constants";
import email from "../../assets/email.png";
import phone from "../../assets/phone.png";
import date from "../../assets/dateblue.png";
import book from "../../assets/open book.png"
import type { Member } from "../../types/Types";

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

type DeleteMemberModalProps = {
  member: Member;
  onClose: () => void;
  onDeleteMembership?: (member: Member) => void;
  onDeleteMember?: (member: Member) => void;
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

function fineFor(book: IssuedBook, rate: number): number {
  const d = daysBetween(book.dueDate);
  return d > 0 ? d * rate : 0;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

type ConfirmModalProps = {
  title: string;
  message: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
};

const ConfirmModal: React.FC<ConfirmModalProps> = ({
  title,
  message,
  confirmLabel,
  onCancel,
  onConfirm,
}) => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] p-4">
    <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl">
    
      <div className="flex items-center gap-3 px-5 py-4 border-b border-dashed border-red-200">
        <div className="w-8 h-8 rounded-lg bg-[#E7000B] flex items-center justify-center shrink-0">
         
          <img src={deletei} alt="" className="w-4 h-4" />
        </div>
        <p className="font-bold text-base text-gray-900">{title}</p>
        <button
          onClick={onCancel}
          className="ml-auto p-1 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
        >
          ✕
        </button>
      </div>

      <div className="px-5 py-4">
        <p className="text-sm text-gray-500">{message}</p>
      </div>

  
      <div className="flex gap-3 px-5 pb-5">
        <button
          onClick={onCancel}
          className="flex-1 px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors" >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          className="flex-1 px-4 py-2 rounded-lg bg-[#FFBEC1] text-[#E60707] text-sm font-semibold flex items-center justify-center gap-1.5"
         style={{...FONTS.smalltext}}>
          
          <img src={deletered} alt="" className="w-4 h-4 mb-0.5"  />
          {confirmLabel}
        </button>
      </div>
    </div>
  </div>
);
const DeleteMemberModal: React.FC<DeleteMemberModalProps> = ({
  member,
  onClose,
  onDeleteMembership,
  onDeleteMember,
  finePerDay = FINE_PER_DAY,
}) => {
  const [confirmType, setConfirmType] = useState<"membership" | "member" | null>(null);

  // Use borrowingHistory from API
  const books = (member.borrowingHistory || member.issuedBooks || [])
    .filter((b: any) => b.status === "Active" || !b.returnDate);
  const atHome = books.filter((b: any) => b.issueType === "Take Home" || b.issueLocation === "Home").length;
  const totalFine = books.reduce((sum: number, b: any) => sum + fineFor(b, finePerDay), 0);
  const joinedDate = member.membershipDate || member.joined || member.memberSince || member.createdAt;

  const handleConfirm = () => {
    if (confirmType === "membership" && onDeleteMembership) {
      onDeleteMembership(member);
    } else if (confirmType === "member" && onDeleteMember) {
      onDeleteMember(member);
    }
    setConfirmType(null);
    onClose();
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <div className="bg-white rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto scrollbar-hide shadow-2xl flex flex-col">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-dashed border-red-200 sticky top-0  bg-white z-10 rounded-t-2xl">
            <div className="w-8 h-8 rounded-lg bg-[#E7000B] flex items-center justify-center shrink-0">
            
              <img src={deletei} alt="" className="w-4 h-4"/>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-base text-red-600">Delete  Member Details</p>
              <p className="text-xs text-gray-400 mt-0.5">
                Are you sure you want to delete this staff member? This action cannot be undone.
              </p>
            </div>
            <button
              onClick={onClose}
              className="ml-auto p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors shrink-0"
            >
              ✕
            </button>
          </div>

          <div className="px-5 py-5 space-y-4 flex-1">

            <div className="rounded-xl border border-gray-200 px-4 py-4 grid grid-cols-2 gap-x-6 gap-y-3">
             
              <div className="flex flex-col gap-0.5">
                <span className="flex items-center gap-1.5 text-[11px] text-gray-400 font-medium">
                 
                  <img src={user} alt="" className="w-4 h-4"/>
                  Member Name
                </span>
                <span className="text-sm font-semibold text-gray-900 pl-5">{member.name}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="flex items-center gap-1.5 text-[11px] text-gray-400 font-medium">
                 
                   <img src={user} alt="" className="w-4 h-4"/>
                  Member Id
                </span>
                <span className="text-sm font-semibold text-gray-900 pl-5">{member.memberId ?? member._id}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="flex items-center gap-1.5 text-[11px] text-gray-400 font-medium">
                 
                  <img src={email} alt="" className="w-4 h-4" />
                  Email
                </span>
                <span className="text-sm font-semibold text-gray-900 pl-5">{member.email}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="flex items-center gap-1.5 text-[11px] text-gray-400 font-medium">

                  <img src={phone} alt="" className="w-4 h-4" />
                  Phone
                </span>
                <span className="text-sm font-semibold text-gray-900 pl-5">{member.phoneNumber || member.phone || '-'}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="flex items-center gap-1.5 text-[11px] text-gray-400 font-medium">
                  
                  <img src={date} alt="" className="w-4 h-4" />
                  Member Since
                </span>
                <span className="text-sm font-semibold text-gray-900 pl-5">{joinedDate ? new Date(joinedDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '-'}</span>
              </div>
            </div>
            <div className="flex gap-0 rounded-xl border border-gray-200 overflow-hidden divide-x divide-gray-200">
              <div className="flex-1 flex flex-col items-center justify-center py-3">
                <span className="text-xl font-bold text-[#155DFC]">{books.length}</span>
                <span className="text-[11px] text-gray-400 mt-0.5">Books Held</span>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center py-3">
                <span className={`text-xl font-bold ${atHome > 0 ? "text-[#F54900]" : "text-gray-900"}`}>
                  {atHome}
                </span>
                <span className="text-[11px] text-gray-400 mt-0.5">At Home</span>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center py-3">
                <span className={`text-xl font-bold ${totalFine > 0 ? "text-[#E7000B]" : "text-gray-900"}`}>
                  ₹{totalFine}
                </span>
                <span className="text-[11px] text-gray-400 mt-0.5">Total Fines</span>
              </div>
            </div>
            {books.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  {/* <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z" />
                  </svg> */}
                  <img src={book} alt="" className="h-4 w-4" />
                  <p className="font-semibold text-sm text-gray-900">Books Currently Held by Member</p>
                </div>

                <div className="flex flex-col gap-3">
                  {books.map((book) => {
                    const overdueDays = daysBetween(book.dueDate);
                    const isOverdue = overdueDays > 0;
                    const bookFine = fineFor(book, finePerDay);

                    return (
                      <div
                        key={book.id}
                        className="rounded-xl border border-gray-200 px-4 py-3"
                      >
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <span className="text-xs font-medium text-gray-500">
                            ID: <span className="text-[#4F39F6] font-semibold">{book.id}</span>
                          </span>
                          <span className="text-xs text-gray-400">Rack {book.rack}</span>
                        </div>

                        <p className="font-semibold text-sm text-gray-900">{book.title}</p>
                        <p className="text-xs text-gray-500 mb-2.5">{book.author}</p>

                        <div className="grid grid-cols-2 gap-x-4 text-xs">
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
                              {isOverdue ? `${overdueDays} days overdue` : "Active"}
                            </span>
                          </div>
                        </div>

                        {isOverdue && bookFine > 0 && (
                          <div className="mt-2.5 flex items-center justify-between bg-red-50 border border-red-100 rounded-lg px-3 py-1.5 text-xs">
                            <span className="text-red-500 font-medium">Fine Amount:</span>
                            <span className="text-red-600 font-semibold">
                              ₹{bookFine} ({overdueDays} days × ₹{finePerDay}/day)
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
            {totalFine > 0 && (
              <div className="flex items-center justify-between bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-red-500">
                  {/* <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                  </svg> */}
                  <img src={deletered} alt="" className="w-4 h-4"/>
                  Total Outstanding Fine:
                </div>
                <span className="text-red-600 font-bold text-sm">₹{totalFine}</span>
              </div>
            )}
          </div>
          <div className="sticky bottom-0 bg-white border-t border-gray-100 px-3 py-3 rounded-b-2xl">
            <div className="flex gap-2 h-10" style={{...FONTS.smalltext}}>
              <button
                onClick={onClose}
                className="flex-1 px-4 py-2.5 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>

              {/* <button
                onClick={() => setConfirmType("membership")}
                className="flex-1 px-4 py-2.5 rounded-lg bg-[#FFBEC1] text-[#E60707] text-sm font-semibold flex items-center justify-center gap-1.5"
              >
                <img src={deletered} alt="" className="h-4 w-4" />
                Delete Membership
              </button> */}
              <button
                onClick={() => setConfirmType("member")}
                className="flex-1 px-4 py-2.5 rounded-lg bg-[#E60707] text-white text-sm font-semibold flex items-center justify-center gap-1.5 "
              >
                <img src={deletei} alt="" className="h-4 w-4"/>
                Delete Member
              </button>
            </div>
          </div>
        </div>
      </div>
      {confirmType === "membership" && (
        <ConfirmModal
          title="Delete Membership"
          message="Are you sure you want to delete  membership? This action cannot be undone."
          confirmLabel="Delete Membership"
          onCancel={() => setConfirmType(null)}
          onConfirm={handleConfirm}
        />
      )}

      {confirmType === "member" && (
        <ConfirmModal
          title="Delete Member"
          message="Are you sure you want to permanently delete this member? All data will be lost. This action cannot be undone."
          confirmLabel="Delete Member"
          onCancel={() => setConfirmType(null)}
          onConfirm={handleConfirm}
        />
      )}
    </>
  );
};

export default DeleteMemberModal;