import React from "react";
import edit from"../../assets/edit.png";
type EditStaffProps = {
  onClose: () => void;
};

const EditStaffbook: React.FC<EditStaffProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-lg rounded-xl shadow-lg p-5 max-h-[90vh] overflow-y-auto">

        {/* Header */}
         <div className="flex  gap-2   ">
          
   <div className="bg-[#4F39F6] w-9 h-9 rounded-xl flex items-center  justify-center">
              <img src={edit} alt="" className="h-5 w-5" />
            </div>
          <div className="flex-1">
              
            <p className="font-bold">Edit Staff Member</p>
            <p className="text-xs text-gray-400">Update the details for staff member STAFF001. Leave password blank to keep the current password.
</p>
   
          </div>

          <button onClick={onClose} className="text-xl">✕</button>
        </div>

        {/* Basic Information */}
        <div className="mb-4 py-3">
          <h3 className="font-semibold mb-2">Basic Information</h3>

          <label className="text-sm">Full Name *</label>
          <input
            type="text"
            placeholder="Enter full name"
            className="w-full bg-gray-100 border border-gray-300 rounded-lg p-2 mb-3"
          />

          <label className="text-sm">Email *</label>
          <input
            type="email"
            placeholder="staff@example.com"
            className="w-full bg-gray-100 border border-gray-300 rounded-lg p-2 mb-3"
          />

          <label className="text-sm">Phone *</label>
          <input
            type="text"
            placeholder="1234567890"
            className="w-full bg-gray-100 border border-gray-300 rounded-lg p-2 mb-3"
          />

          <label className="text-sm">Password *</label>
          <input
            type="password"
            placeholder="Minimum 6 characters"
            className="w-full bg-gray-100 border border-gray-300 rounded-lg p-2"
          />
        </div>

        {/* Work Information */}
        <div className="mb-4">
          <h3 className="font-semibold mb-2">Work Information</h3>

          <label className="text-sm">Department *</label>
          <select className="w-full bg-gray-100 border border-gray-300 rounded-lg p-2 mb-3">
            <option className="text-sm">Select department</option>
            <option>Library</option>
            <option>Technical</option>
          </select>

          <label className="text-sm">Shift *</label>
          <select className="w-full bg-gray-100 border border-gray-300 rounded-lg p-2 mb-3">
            <option>Morning (8 AM - 2 PM)</option>
            <option>Evening (2 PM - 8 PM)</option>
          </select>

          <label className="text-sm">Status</label>
          <select className="w-full bg-gray-100 border border-gray-300 rounded-lg p-2 mb-3">
            <option>Active</option>
            <option>Inactive</option>
          </select>

          <label className="text-sm">Qualification</label>
          <input
            type="text"
            placeholder="Bachelor's in Library Science"
            className="w-full bg-gray-100 border border-gray-300 rounded-lg p-2"
          />
        </div>

        {/* Additional Information */}
        <div className="mb-4">
          <h3 className="font-semibold mb-2">Additional Information</h3>

          <label className="text-sm">Address</label>
          <input
            type="text"
            placeholder="Chennai"
            className="w-full bg-gray-100 border border-gray-300 rounded-lg p-2 mb-3"
          />

          <label className="text-sm">Emergency Contact</label>
          <input
            type="text"
            placeholder="+91 1234567890"
            className="w-full bg-gray-100 border border-gray-300 rounded-lg p-2"
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 mt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg"
          >
            Cancel
          </button>

          <button
            className="px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            Update Staff Member
          </button>
        </div>

      </div>
    </div>
  );
};

export default EditStaffbook;
