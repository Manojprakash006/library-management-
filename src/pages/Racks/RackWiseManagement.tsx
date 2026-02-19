// const RackWiseManagement = () => {
//   return (
//     <div>RackWiseManagement</div>
//   )
// }

// export default RackWiseManagement

import { X } from "lucide-react";
import add from "../../assets/addnew.png";

interface AddStaffModalProps {
  onClose: () => void;
}

const RackWiseManagement: React.FC<AddStaffModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

      <div className="w-full max-w-3xl rounded-3xl bg-white p-6 shadow-lg 
                      max-h-[90vh] overflow-y-auto scrollbar-hide">

        {/* Header */}
        <div className="flex items-center justify-between pb-3">
          <div className="flex gap-4">
            <div className="bg-[#4F39F6] w-9 h-9 rounded-xl flex items-center justify-center">
              <img src={add} alt="" className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Add Staff
              </h2>
              <p className="text-sm text-gray-500">
                Fill in the details below to add a new staff member to the system.
              </p>
            </div>
          </div>

          <button onClick={onClose}>
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Basic Information */}
        <h3 className="mt-4 font-semibold text-sm">Basic Information</h3>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">

          <div>
            <label className="text-sm font-medium">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              placeholder="Enter full name"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              placeholder="staff@example.com"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium">
              Phone <span className="text-red-500">*</span>
            </label>
            <input
              placeholder="1234567890"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium">
              Password <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              placeholder="Minimum 6 characters"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

        </div>

        {/* Work Information */}
        <h3 className="mt-6 font-semibold text-sm">Work Information</h3>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">

          <div>
            <label className="text-sm font-medium">
              Department <span className="text-red-500">*</span>
            </label>
            <select className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm">
              <option>Select department</option>
              <option>Cataloging</option>
              <option>Reference Services</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium">
              Shift <span className="text-red-500">*</span>
            </label>
            <select className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm">
              <option>Morning (8 AM - 2 PM)</option>
              <option>Afternoon (2 PM - 8 PM)</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium">Status</label>
            <select className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm">
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <label className="text-sm font-medium">Qualification</label>
            <input
              placeholder="e.g., Bachelor's in Library Science"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

        </div>

        {/* Additional Information */}
        <h3 className="mt-6 font-semibold text-sm">Additional Information</h3>

        <div className="mt-4 space-y-4">

          <div>
            <label className="text-sm font-medium">Address</label>
            <input
              placeholder="Enter complete address"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Emergency Contact</label>
            <input
              placeholder="Name and phone number"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

        </div>

        {/* Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row justify-end gap-3">

          <button
            onClick={onClose}
            className="rounded-lg border border-[#0000001A] px-4 py-2 text-sm w-full sm:w-auto"
          >
            Cancel
          </button>

          <button className="rounded-lg bg-[#4F39F6] px-4 py-2 text-sm text-white flex items-center justify-center gap-2 w-full sm:w-auto">
            Add Staff Member
          </button>

        </div>

      </div>
    </div>
  );
};

export default RackWiseManagement;
