import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store/store";
import { editStaff, fetchStaff } from "../../features/Staff/thunks";
import type { Staff } from "../../types/Types";
import edit from"../../assets/edit.png";
import toast from "react-hot-toast";

type EditStaffProps = {
  staff: Staff;
  onClose: () => void;
};

const EditStaffbook: React.FC<EditStaffProps> = ({ staff, onClose }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: staff.fullName || staff.name || "",
    email: staff.email || "",
    phone: staff.phone || staff.phoneNumber || "",
    shift: staff.shift || "Morning",
    status: staff.status || (staff.isActive ? "Active" : "Inactive"),
    department: staff.department || "General",
    role: staff.role || "staff",
    password: "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      await dispatch(editStaff({ id: staff._id, data: formData })).unwrap();
      await dispatch(fetchStaff());
      toast.success("Staff updated successfully!");
      onClose();
    } catch (error) {
      console.error("Failed to update staff:", error);
      toast.error("Failed to update staff");
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white  p-6   w-full max-w-4xl   max-h-[90vh] rounded-2xl shadow-lg  overflow-y-auto scrollbar-hide">
         <div className="flex  gap-2   ">
          
   <div className="bg-[#4F39F6] w-9 h-9 rounded-xl flex items-center  justify-center">
              <img src={edit} alt="" className="h-5 w-5" />
            </div>
          <div className="flex-1">
              
            <p className="font-bold">Edit Staff Member</p>
            <p className="text-xs text-gray-400">Update the details for staff member {staff.staffId || staff._id}. Leave password blank to keep the current password.
</p>
   
          </div>

          <button onClick={onClose} className="text-xl">✕</button>
        </div>
        <div className="mb-4 py-3">
          <h3 className="font-semibold mb-2">Basic Information</h3>

          <label className="text-sm">Full Name *</label>
          <input
            type="text"
            value={formData.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            placeholder="Enter full name"
            minLength={2}
            maxLength={100}
            className="w-full bg-gray-100 border border-gray-300 rounded-lg p-2 mb-3" />

          <label className="text-sm">Email *</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="staff@example.com"
            className="w-full bg-gray-100 border border-gray-300 rounded-lg p-2 mb-3" />

          <label className="text-sm">Phone *</label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="1234567890"
            minLength={10}
            maxLength={20}
            className="w-full bg-gray-100 border border-gray-300 rounded-lg p-2 mb-3"/>

          <label className="text-sm">Password</label>
          <div className="relative mb-3">
            <input
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={(e) => handleChange('password', e.target.value)}
              placeholder="Leave blank to keep current password"
              minLength={6}
              maxLength={100}
              className="w-full bg-gray-100 border border-gray-300 rounded-lg p-2 pr-10" />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-2.5 text-gray-500 hover:text-gray-700"
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
        </div>
        <div className="mb-4">
          <h3 className="font-semibold mb-2">Work Information</h3>

          <label className="text-sm">Department</label>
          <input
            type="text"
            value={formData.department}
            disabled
            className="w-full bg-gray-200 border border-gray-300 rounded-lg p-2 mb-3 cursor-not-allowed opacity-70"
          />

          <label className="text-sm">Role</label>
          <select
            value={formData.role}
            disabled
            className="w-full bg-gray-200 border border-gray-300 rounded-lg p-2 mb-3 cursor-not-allowed opacity-70"
          >
            <option value="staff">Staff</option>
          </select>

          <label className="text-sm">Shift *</label>
          <select
            value={formData.shift}
            onChange={(e) => handleChange('shift', e.target.value)}
            className="w-full bg-gray-100 border border-gray-300 rounded-lg p-2 mb-3"
          >
            <option value="Morning">Morning</option>
            <option value="Afternoon">Afternoon</option>
            <option value="Evening">Evening</option>
          </select>
          <label className="text-sm">Status</label>
          <select
            value={formData.status}
            onChange={(e) => handleChange('status', e.target.value)}
            className="w-full bg-gray-100 border border-gray-300 rounded-lg p-2 mb-3"
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
        <div className="flex justify-end gap-3 mt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg">
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50" >
            {isSubmitting ? 'Updating...' : 'Update Staff Member'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditStaffbook;
