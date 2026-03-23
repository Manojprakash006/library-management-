import React from "react";
import bookIcon from "../../../assets/Book.png";
import book from "../../../assets/open book.png";
import clock from "../../../assets/clock.png"
import calendarIcon from "../../../assets/dateblack.png";
import userIcon from "../../../assets/usersblack.png";

type IssueDetailsProps = {
  onClose: () => void;
  issue: {
    _id: string;
    book: {
      _id: string;
      bookId?: string;
      title: string;
      author: string;
      isbn: string;
      category: string;
    };
    member: {
      _id: string;
      memberId?: string;
      name: string;
      email: string;
    };
    issueType: string;
    issueDate: string;
    dueDate: string;
    status: string;
  };
};

const RescentIssueview: React.FC<IssueDetailsProps> = ({ onClose, issue }) => {
  const isInsideLibrary = issue.issueType === 'Reading Inside Library';
  const dueDateDisplay = isInsideLibrary ? 'Reading Inside Library' : new Date(issue.dueDate).toLocaleDateString();

  return (
    <div className="fixed  inset-0 bg-black/40 flex items-center justify-center z-50 p-3">
      <div className="bg-white  p-6   w-full max-w-4xl   max-h-[90vh] rounded-2xl shadow-lg  overflow-y-auto scrollbar-hide">
        {/* <div className="w-full max-w-4xl rounded-3xl bg-white p-6 shadow-lg  max-h-[90vh] overflow-y-auto scrollbar-hide"> */}
        <div className="flex justify-between items-center px-5 py-4 border-b">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <img src={bookIcon} className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-semibold text-lg">Issue Details</h2>
              <p className="text-xs text-gray-500">
                Complete information about this book issue
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-xl">✕</button>
        </div>
        <div className="bg-green-500 text-white px-5 py-4 flex flex-col sm:flex-row justify-between gap-2">
          <div>
            <p className="font-semibold flex items-center gap-2">ACTIVE ISSUE</p>
            <p className="text-sm">{isInsideLibrary ? 'Reading Inside Library' : `Due: ${dueDateDisplay}`}</p>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-sm">{isInsideLibrary ? 'Type' : 'Due Date'}</p>
            <p className="font-bold">{dueDateDisplay}</p>
          </div>
        </div>
        <div className="p-5 space-y-6 text-sm">
          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <img src={book} className="w-5 h-5" />
              Book Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <Info label="Book ID" value={`#${issue.book.bookId || issue.book._id}`} />
              <Info label="Title" value={issue.book.title} />
              <Info label="Author" value={issue.book.author} />
              <Info label="Category" value={issue.book.category} />
              <Info label="ISBN" value={issue.book.isbn} />
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <img src={userIcon} className="w-5 h-5" />
              Member Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <Info label="Member ID" value={`#${issue.member.memberId || issue.member._id}`} />
              <Info label="Name" value={issue.member.name} />
              <Info label="Email" value={issue.member.email} />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <img src={clock} className="w-5 h-5" />
              Issue Timeline
            </h3>

            <div className="bg-gray-50 border border-gray-300 rounded-xl p-4 grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Issue Date */}
              <div className="flex items-start gap-3">
                <div className="bg-green-100 p-2 rounded-full">
                  <img src={calendarIcon} className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Issue Date</p>
                  <p className="font-semibold text-sm">{new Date(issue.issueDate).toLocaleDateString()}</p>
                </div>
              </div>

              {/* Due Date */}
              <div className="flex items-start gap-3 justify-between">
                <div className="flex gap-3">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <img src={calendarIcon} className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">{isInsideLibrary ? 'Return Status' : 'Due Date'}</p>
                    <p className="font-semibold text-sm">{dueDateDisplay}</p>
                  </div>
                </div>

                <span className="bg-blue-500 text-white text-xs px-3 py-1 rounded-full h-fit">
                  {issue.status}
                </span>
              </div>

            </div>
          </div>

        </div>
        <div className="border-t px-5 py-4 flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex gap-15 text-sm">
            <div>
              <p className="text-gray-500">Issue Type</p>
              <span className="border border-gray-200 px-2 py-0.5 rounded text-xs">
                {issue.issueType}
              </span>
            </div>
            <div>
              <p className="text-gray-500">Status</p>
              <span className="bg-green-500 text-white text-xs px-3 py-1 rounded-full">
                {issue.status}
              </span>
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

export default RescentIssueview;