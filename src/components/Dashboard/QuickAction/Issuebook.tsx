import React from "react";
import bookIcon from "../../../assets/Book.png";
import book from "../../../assets/open book.png";
import clock from "../../../assets/clock.png"
import calendarIcon from "../../../assets/dateblack.png";
import userIcon from "../../../assets/usersblack.png";

type IssueDetailsProps = {
  onClose: () => void;
};

const RescentIssueview: React.FC<IssueDetailsProps> = ({ onClose }) => {
  return (
    <div className="fixed  inset-0 bg-black/40 flex items-center justify-center z-50 p-3">
      <div className="bg-white  p-6   w-full max-w-4xl   max-h-[90vh] rounded-2xl shadow-lg  overflow-y-auto scrollbar-hide">
      {/* <div className="w-full max-w-4xl rounded-3xl bg-white p-6 shadow-lg  max-h-[90vh] overflow-y-auto scrollbar-hide"> */}

        {/* Header */}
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

        {/* Active Issue Bar */}
        <div className="bg-green-500 text-white px-5 py-4 flex flex-col sm:flex-row justify-between gap-2">
          <div>
            <p className="font-semibold flex items-center gap-2">ACTIVE ISSUE</p>
            <p className="text-sm">6 days remaining</p>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-sm">Due Date</p>
            <p className="font-bold">03 Feb 2026</p>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 space-y-6 text-sm">

          {/* Book Information */}
          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <img src={book} className="w-5 h-5" />
              Book Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <Info label="Book ID" value="#3" />
              <Info label="Title" value="The Great Gatsby" />
              <Info label="Author" value="F. Scott Fitzgerald" />
              <Info label="Category" value="Fiction" />
              <Info label="Location" value="Rack 01" />
            </div>
          </div>

          {/* Member Information */}
          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <img src={userIcon} className="w-5 h-5" />
              Member Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <Info label="Member ID" value="2025004" />
              <Info label="Name" value="Arun Kumar" />
              <Info label="Email" value="arun@gmail.com" />
              <Info label="Phone" value="+91-9876543210" />
              <Info label="Member Since" value="15 Jun 2026" />
            </div>
          </div>

          {/* Issue Timeline */}
          {/* Issue Timeline */}
<div className="mt-4">
  <h3 className="font-semibold mb-3 flex items-center gap-2">
    <img src={clock} className="w-5 h-5" />
    Issue Timeline
  </h3>

  <div className="bg-gray-50 border rounded-xl p-4 grid grid-cols-1 md:grid-cols-2 gap-6">

    {/* Issue Date */}
    <div className="flex items-start gap-3">
      <div className="bg-green-100 p-2 rounded-full">
        <img src={calendarIcon} className="w-4 h-4" />
      </div>
      <div>
        <p className="text-gray-500 text-sm">Issue Date</p>
        <p className="font-semibold text-sm">15 Jan 2026, 05:30 AM</p>
      </div>
    </div>

    {/* Due Date */}
    <div className="flex items-start gap-3 justify-between">
      <div className="flex gap-3">
        <div className="bg-blue-100 p-2 rounded-full">
          <img src={calendarIcon} className="w-4 h-4" />
        </div>
        <div>
          <p className="text-gray-500 text-sm">Due Date</p>
          <p className="font-semibold text-sm">25 Jan 2026</p>
        </div>
      </div>

      <span className="bg-blue-500 text-white text-xs px-3 py-1 rounded-full h-fit">
        6 days remaining
      </span>
    </div>

  </div>
</div>

        </div>

        {/* Footer */}
        <div className="border-t px-5 py-4 flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex gap-15 text-sm">
           <div>
                <p className="text-gray-500">Issue Type</p>
                <span className="border border-gray-200 px-2 py-0.5 rounded text-xs">
                  Home
                </span>
              </div>
            <div>
                <p className="text-gray-500">Status</p>
                <span className="bg-green-500 text-white text-xs px-3 py-1 rounded-full">
                  active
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