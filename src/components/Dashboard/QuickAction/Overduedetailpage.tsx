import React from "react";
import book from "../../../assets/open book.png";
import clock from "../../../assets/clock.png";
import calendarIcon from "../../../assets/dateblack.png";
import userIcon from "../../../assets/usersblack.png";
import warning from "../../../assets/overdueblack.png";
import warningred from "../../../assets/overdue.png";
import rupee from "../../../assets/Icon (1).png";
import payment from "../../../assets/dateblue.png";

type Props = {
  onClose: () => void;
};

const OverdueIssueView: React.FC<Props> = ({ onClose }) => {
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
              <p className="text-sm">2 days past due date</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm">Fine Amount</p>
            <p className="font-bold">₹ 10</p>
          </div>
        </div>
        <div className="p-5 space-y-6 text-sm">
          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <img src={book} className="w-5 h-5" />
              Book Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 p-2 md:grid-cols-3 gap-4">
              <Info label="Book ID" value="#2" />
              <Info label="Title" value="Operating Systems" />
              <Info label="Author" value="Abraham Silberschatz" />
              <Info label="Category" value="Computer Science" />
              <Info label="Location" value="Rack 03" />
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <img src={userIcon} className="w-5 h-5" />
              Member Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 p-2 md:grid-cols-3 gap-4">
              <Info label="Member ID" value="2026001" />
              <Info label="Name" value="Arun Kumar" />
              <Info label="Email" value="arun@gmail.com" />
              <Info label="Phone" value="+91-9876543210" />
              <Info label="Member Since" value="15 Jun 2026" />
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
                  <p className="font-semibold">15 Jan 2026, 05:30 AM</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-blue-100 p-2 rounded-full">
                  <img src={calendarIcon} className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-gray-500">Due Date</p>
                  <p className="font-semibold">25 Jan 2026</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-red-100   rounded-full">
                  <img src={warningred} className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-red-500 font-semibold">Overdue</p>
                  <p className="text-sm">2 days overdue</p>
                  <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded">
                    Fine: ₹10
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
                  <p className="font-semibold">Reason</p>
                </div>
                <p className="text-gray-500">Lost</p>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-1">
                  <img src={payment} className="w-5 h-5" />
                  <p className="font-semibold">Payment Status</p>
                </div>
                <p className="text-gray-500">Non Paid</p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-1 text-green-600">
                  <img src={rupee} className="w-5 h-5" />
                  <p className="font-semibold">Amount</p>
                </div>
                <p className="font-bold text-green-600 ">₹ 540</p>
     </div>         </div>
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