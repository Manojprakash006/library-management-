import React, { useState, useRef, useEffect } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store/store";
import { editStaff, fetchStaff } from "../../features/Staff/thunks";
import type { Staff } from "../../types/Types";
import edit from"../../assets/edit.png";
import toast from "react-hot-toast";
import httpClient from "../../api/httpClient";
import { Shift as ShiftType } from "../../types/Types";

type EditStaffProps = {
  staff: Staff;
  onClose: () => void;
};

const EditStaffbook: React.FC<EditStaffProps> = ({ staff, onClose }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [shifts, setShifts] = useState<ShiftType[]>([]);
  const [formData, setFormData] = useState({
    fullName: staff.fullName || staff.name || "",
    email: staff.email || "",
    phone: staff.phone || staff.phoneNumber || "",
    shift: (typeof staff.shift === 'object' ? staff.shift._id : staff.shift) || "",
    status: staff.status || (staff.isActive ? "Active" : "Inactive"),
    department: staff.department || "General",
    role: staff.role || "staff",
    designation: staff.designation || "Staff",
    idProofType: staff.idProofType || "",
    idProofNumber: staff.idProofNumber || "",
    photoUrl: staff.photoUrl || "",
    password: "",
  });

  React.useEffect(() => {
    const fetchShifts = async () => {
      try {
        const response = await httpClient.get('/library/members/shifts');
        setShifts(response.data);
      } catch (error) {
        console.error('Failed to fetch shifts:', error);
      }
    };
    fetchShifts();
  }, []);
  const [errors, setErrors] = useState<any>({});

  const fullNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const shiftRef = useRef<HTMLSelectElement>(null);

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev: any) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleSubmit = async () => {
    const newErrors: any = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone number must be exactly 10 digits";
    }
    if (formData.password && formData.password.length < 6) newErrors.password = "Password must be at least 6 characters";
    // Shift is now optional

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error("Please fill in all required fields", { id: "edit-staff-val" });
      
      if (newErrors.fullName) fullNameRef.current?.focus();
      else if (newErrors.email) emailRef.current?.focus();
      else if (newErrors.phone) phoneRef.current?.focus();
      else if (newErrors.password) passwordRef.current?.focus();
      else if (newErrors.shift) shiftRef.current?.focus();
      
      return;
    }

    setIsSubmitting(true);
    try {
      // Create a copy of the data and remove the password if it's empty
      const payload: any = { ...formData };
      if (!payload.password) {
        delete payload.password;
      }

      await dispatch(editStaff({ id: staff._id, data: payload })).unwrap();
      await dispatch(fetchStaff({ page: 1, limit: 10 })); // Assuming standard params
      toast.success("Staff updated successfully!");
      onClose();
    } catch (error: any) {
      console.error("Failed to update staff:", error);
      toast.error(error || "Failed to update staff");
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="w-full max-w-4xl rounded-2xl bg-white shadow-lg max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-6 overflow-y-auto custom-scrollbar">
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
            ref={fullNameRef}
            type="text"
            value={formData.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            placeholder="Enter full name"
            className={`w-full border rounded-lg p-2 mb-1 transition-all ${errors.fullName ? 'bg-red-50 border-red-500' : 'bg-gray-100 border-gray-300'}`} />
          {errors.fullName && <p className="text-red-500 text-[10px] font-bold mb-3 uppercase">{errors.fullName}</p>}
          {!errors.fullName && <div className="mb-3"></div>}

          <label className="text-sm">Email *</label>
          <input
            ref={emailRef}
            type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="staff@example.com"
            className={`w-full border rounded-lg p-2 mb-1 transition-all ${errors.email ? 'bg-red-50 border-red-500' : 'bg-gray-100 border-gray-300'}`} />
          {errors.email && <p className="text-red-500 text-[10px] font-bold mb-3 uppercase">{errors.email}</p>}
          {!errors.email && <div className="mb-3"></div>}

          <label className="text-sm">Phone *</label>
          <input
            ref={phoneRef}
            type="tel"
            value={formData.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="1234567890"
            className={`w-full border rounded-lg p-2 mb-1 transition-all ${errors.phone ? 'bg-red-50 border-red-500' : 'bg-gray-100 border-gray-300'}`} />
          {errors.phone && <p className="text-red-500 text-[10px] font-bold mb-3 uppercase">{errors.phone}</p>}
          {!errors.phone && <div className="mb-3"></div>}

          <label className="text-sm">Password</label>
          <div className="relative mb-3">
            <input
              ref={passwordRef}
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={(e) => handleChange('password', e.target.value)}
              placeholder="Leave blank to keep current password"
              className={`w-full border rounded-lg p-2 pr-10 transition-all ${errors.password ? 'bg-red-50 border-red-500' : 'bg-gray-100 border-gray-300'}`} />
            {errors.password && <p className="text-red-500 text-[10px] font-bold mt-1 uppercase">{errors.password}</p>}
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
            <option value="admin">Admin</option>
          </select>

          <label className="text-sm">Designation</label>
          <select
            value={formData.designation}
            onChange={(e) => handleChange('designation', e.target.value)}
            className="w-full bg-gray-100 border border-gray-300 rounded-lg p-2 mb-3"
          >
            <option value="Staff">General Staff</option>
            <option value="Cataloguer">Cataloguer (Book Management)</option>
            <option value="Circulation Officer">Circulation Officer (Member & Issues)</option>
            <option value="Accountant">Accountant (Payment Handling)</option>
          </select>

          <label className="text-sm">ID Proof Type</label>
          <select
            value={formData.idProofType}
            onChange={(e) => handleChange('idProofType', e.target.value)}
            className="w-full bg-gray-100 border border-gray-300 rounded-lg p-2 mb-3"
          >
            <option value="">Select Proof Type</option>
            <option value="Aadhar">Aadhar Card</option>
            <option value="PAN">PAN Card</option>
            <option value="License">Driving License</option>
            <option value="VoterID">Voter ID</option>
          </select>

          <label className="text-sm">ID Proof Number</label>
          <input
            type="text"
            value={formData.idProofNumber}
            onChange={(e) => handleChange('idProofNumber', e.target.value)}
            placeholder="Enter ID number"
            className="w-full bg-gray-100 border border-gray-300 rounded-lg p-2 mb-3"
          />

          <label className="text-sm">Photo URL</label>
          <input
            type="text"
            value={formData.photoUrl}
            onChange={(e) => handleChange('photoUrl', e.target.value)}
            placeholder="Paste photo URL"
            className="w-full bg-gray-100 border border-gray-300 rounded-lg p-2 mb-3"
          />

          <label className="text-sm">Shift</label>
          <select
            ref={shiftRef}
            value={formData.shift}
            onChange={(e) => handleChange('shift', e.target.value)}
            className={`w-full border rounded-lg p-2 mb-1 transition-all ${errors.shift ? 'bg-red-50 border-red-500' : 'bg-gray-100 border-gray-300'}`}
          >
            <option value="" disabled>Select Shift</option>
            {shifts.map(s => (
              <option key={s._id} value={s._id}>{s.name} ({s.startTime} - {s.endTime})</option>
            ))}
          </select>
          {errors.shift && <p className="text-red-500 text-[10px] font-bold mb-3 uppercase">{errors.shift}</p>}
          {!errors.shift && <div className="mb-3"></div>}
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
    </div>
  );
};

export default EditStaffbook;
