import React from "react";
import warning from "../../assets/deletewhite.png"

interface Props {
  onClose: () => void;
}

const DeleteStaffbooks: React.FC<Props> = ({ onClose}) => {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

      <div className="bg-white rounded-2xl w-[600px] p-6">

        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="bg-red-600 w-10 h-10 rounded-xl flex items-center justify-center">
              <img src={warning} alt="warning" className="w-5 h-5" />
            </div>

            <div>
              <h2 className="text-xl font-bold text-red-600">
                Delete Staff Member
              </h2>
              <p className="text-gray-500 text-sm">
                Are you sure you want to delete this staff member? This action cannot be undone.
              </p>
            </div>
          </div>

          <button onClick={onClose} className="text-xl">✕</button>
        </div>

        {/* Info Box */}
        <div className="bg-gray-100 rounded-xl p-4 mt-5 space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-600">Staff ID:</span>
            <span className="font-medium">STAFF001</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600">Name:</span>
            <span className="font-medium">John Smith</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600">Email:</span>
            <span className="font-medium">john.smith@library.com</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600">Department:</span>
            <span className="font-medium">Cataloging</span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-5 py-2 border rounded-lg"
          >
            Cancel
          </button>

          <button
            // onClick={}
            className="px-5 py-2 bg-red-600 text-white rounded-lg flex items-center gap-2"
          >
            <img src={warning} alt="icon" className="w-4 h-4" />
            Delete Staff
          </button>
        </div>

      </div>
    </div>
  );
};

export default DeleteStaffbooks;
