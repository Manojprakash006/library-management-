import React, { useState } from "react";
import bookIcon from "../../../assets/booksss.png"; // use your book icon
import calendarIcon from "../../../assets/date.png";
import reject from "../../../assets/reject.png"


type Props = {
  onClose: () => void;
};

const DeclineRentalRequest: React.FC<Props> = ({ onClose }) => {
  const [selectedReason, setSelectedReason] = useState("");

  const reasons = [
    "Book is currently checked out",
    "Book is under maintenance",
    "Book is reserved by another customer",
    "Insufficient stock available",
    "Rental period exceeds policy limits",
    "Other reason",
  ];

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-3">
      <div className="bg-white rounded-2xl w-full  max-w-md max-h-[90vh] overflow-y-auto scrollbar-hide shadow-2xl flex flex-col">
        <div className="flex justify-between bg-pink-200 items-center px-4 py-3">
          <div>
            <h2 className="font-semibold text-lg text-black">
              Decline Rental Request
            </h2>
            <p className="text-sm text-gray-600">
              Provide a reason and next availability date for the book
            </p>
          </div>
          <button onClick={onClose} className="text-xl text-gray-600">×</button>
        </div>
        <div className="bg-white p-4 space-y-4">
          <div className="flex items-center gap-3  border border-gray-200 rounded-lg p-3 shadow-lg">
            <img src={bookIcon} className="w-8 h-8" />
            <div>
              <p className="font-semibold">The Midnight Library</p>
              <p className="text-sm text-gray-500">Matt Haig</p>
            </div>
          </div>
          <div>
            <p className="font-medium mb-2">Reason for Decline</p>

            <div className="space-y-2">
              {reasons.map((reason, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedReason(reason)}
                  className={`w-full text-left px-3 py-2 border rounded-lg text-sm 
                  ${
                    selectedReason === reason
                      ? "border-red-200 bg-red-50"
                      : "border-gray-200 hover:bg-gray-50" }`}>
                  {reason}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="font-medium mb-1">
              Next available date (if applicable)
            </p>

            <div className="relative">
              <input
                type="date"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 pr-10 text-sm outline-none" />
              
            </div>

            <p className="  mt-1">
              Leave empty if no future availability is planned
            </p>
          </div>
          <div className="flex justify-between gap-3 pt-3">
            <button
              onClick={onClose}
              className="w-1/2 border border-gray-300 rounded-lg py-2 text-sm hover:bg-gray-100">
              Cancel
            </button>

            <button
              className="w-1/2 bg-red-600 text-white rounded-lg py-2 text-sm flex items-center justify-center gap-2 hover:bg-red-700" >
             <img src={reject} alt="" className="h-4 w-4"/>
Send Decline Email
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DeclineRentalRequest;