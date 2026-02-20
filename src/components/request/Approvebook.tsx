import { X } from "lucide-react";
import React from "react";

type ApproveBookRequestProps = {
  onClose: () => void;
};

const ApproveBook: React.FC<ApproveBookRequestProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-lg">

        {/* Title */}
        <div className="flex items-start justify-between ">
          <div>
              <h2 className="text-lg font-bold mb-1">Approve Book Request</h2>
        <p className="text-sm text-gray-500 mb-4">
          Approve this request and add optional notes for the member
        </p>
                  </div>
        <button onClick={onClose}>
            < X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Book & Member */}
        <div className="mb-4 space-y-3 border px-2 bg-blue-50 border-gray-200">
          <p className="text-sm">
            <span className="font-semibold">Book:</span> Educated
          </p>
          <p className="text-sm">
            <span className="font-semibold">Member:</span> Arun Kumar
          </p>
        </div>

        {/* Notes */}
        <div className="mb-5">
          <label className="block text-sm font-medium mb-1">
            Admin Notes (Optional)
          </label>
          <textarea
            placeholder="Add collection instructions or notes..."
            className="w-full border border-gray-300 rounded-lg p-2 text-sm resize-none  focus:outline-none focus:ring-1 focus:ring-black"
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded-lg text-sm hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm "
          >
            Approve Request
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApproveBook;
