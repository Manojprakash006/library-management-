import React from "react";
import bookIcon from "../../../assets/open book.png";
import clock from "../../../assets/clock.png";
import calendarIcon from "../../../assets/dateblack.png";
import userIcon from "../../../assets/usersblack.png";
import warning from "../../../assets/overdueblack.png";
import warningred from "../../../assets/overdue.png";
import rupee from "../../../assets/Icon (1).png";
import payment from "../../../assets/dateblue.png";

type Props = {
  onClose: () => void;
  issue?: {
    _id?: string;
    book?: {
      _id?: string;
      bookId?: string;
      title?: string;
      author?: string;
      isbn?: string;
      category?: string;
    };
    member?: {
      _id?: string;
      memberId?: string;
      name?: string;
      email?: string;
    };
    issueType?: string;
    issueDate?: string;
    dueDate?: string;
    status?: string;
    daysOverdue?: number;
    fine?: number;
    finePerDay?: number;
  };
};

const OverdueIssueView: React.FC<Props> = ({ onClose, issue = {} }) => {
  const book = issue?.book || {};
  const member = issue?.member || {};
  const formatDate = (dateStr?: string) => dateStr ? new Date(dateStr).toLocaleDateString() : '-';

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-3">
      <div className="bg-white  p-6   w-full max-w-4xl   max-h-[90vh] rounded-2xl shadow-lg  overflow-y-auto scrollbar-hide">
        <div className="flex justify-between items-center m-3 py-4 0">
          <div className="flex items-center gap-3">
            <div className="bg-red-500 p-2 rounded-lg">
              <img src={warning} className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-semibold text-lg">Overdue</h2>
              <p className="text-xs text-gray-500">
                Track book returns and manage inventory status
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-xl">✕</button>
        </div>
        <div className="bg-red-500 text-white px-5 p-4  flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src={warning} className="w-5 h-5" />
            <div>
              <p className="font-semibold">OVERDUE</p>
              <p className="text-sm">{issue?.daysOverdue || 0} days past due date</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm">Fine Amount</p>
            <p className="font-bold">₹ {issue?.fine || 0}</p>
          </div>
        </div>
        <div className="p-5 space-y-6 text-sm">
          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <img src={bookIcon} className="w-5 h-5" />
              Book Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 p-2 md:grid-cols-3 gap-4">
              <Info label="Book ID" value={`#${book?.bookId || book?._id || 'N/A'}`} />
              <Info label="Title" value={book?.title || '-'} />
              <Info label="Author" value={book?.author || '-'} />
              <Info label="Category" value={book?.category || '-'} />
              <Info label="ISBN" value={book?.isbn || '-'} />
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <img src={userIcon} className="w-5 h-5" />
              Member Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 p-2 md:grid-cols-3 gap-4">
              <Info label="Member ID" value={`#${member?.memberId || member?._id || 'N/A'}`} />
              <Info label="Name" value={member?.name || '-'} />
              <Info label="Email" value={member?.email || '-'} />
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <img src={clock} className="w-5 h-5" />
              Issue Timeline
            </h3>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-start gap-3">
                <div className="bg-green-100 p-2 rounded-full">
                  <img src={calendarIcon} className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-gray-500">Issue Date</p>
                  <p className="font-semibold">{formatDate(issue?.issueDate)}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-blue-100 p-2 rounded-full">
                  <img src={calendarIcon} className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-gray-500">Due Date</p>
                  <p className="font-semibold">{formatDate(issue?.dueDate)}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-red-100   rounded-full">
                  <img src={warningred} className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-red-500 font-semibold">Overdue</p>
                  <p className="text-sm">{issue?.daysOverdue || 0} days overdue</p>
                  <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded">
                    Fine: ₹{issue?.fine || 0}
                  </span>
                </div>
              </div>

            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2 text-red-600">
              <img src={warningred} className="w-5 h-5" />
              Overdue Details
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-gray-50 border border-gray-200  rounded-lg p-4">
                <div className="flex items-center gap-2 mb-1">
                  <img src={clock} className="w-5 h-5" />
                  <p className="font-semibold">Fine Per Day</p>
                </div>
                <p className="text-gray-500">₹{issue?.finePerDay || 0}</p>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-1">
                  <img src={payment} className="w-5 h-5" />
                  <p className="font-semibold">Issue Type</p>
                </div>
                <p className="text-gray-500">{issue?.issueType || '-'}</p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-1 text-green-600">
                  <img src={rupee} className="w-5 h-5" />
                  <p className="font-semibold">Total Fine</p>
                </div>
                <p className="font-bold text-green-600 ">₹ {issue?.fine || 0}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Info = ({ label, value }: { label: string; value: string }) => (
  <div>
    <p className="text-gray-500">{label}</p>
    <p className="font-semibold">{value}</p>
  </div>
);

export default OverdueIssueView;