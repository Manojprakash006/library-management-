import { X, Eye, EyeOff } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store/store";
import { addStaff, fetchStaff } from "../../features/Staff/thunks";
import add from "../../assets/addnew.png";
import toast from "react-hot-toast";
import httpClient from "../../api/httpClient";
import { Shift } from "../../types/Types";

interface AddStaffModalProps {
  onClose: () => void;
}

const Addstafbook: React.FC<AddStaffModalProps> = ({ onClose }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    shift: "",
    department: "General",
    qualification: "",
    address: "",
    emergencyContact: "",
    role: "staff",
    designation: "Staff",
    idProofType: "",
    idProofNumber: "",
    photoUrl: "",
  });

  const [errors, setErrors] = useState<any>({});

  useEffect(() => {
    const fetchShifts = async () => {
      try {
        const response = await httpClient.get('/library/members/shifts');
        setShifts(response.data);
        if (response.data.length > 0) {
          setFormData(prev => ({ ...prev, shift: response.data[0]._id }));
        }
      } catch (error) {
        console.error('Failed to fetch shifts:', error);
      }
    };
    fetchShifts();
  }, []);

  // Input refs for auto-focus
  const fullNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const shiftRef = useRef<HTMLSelectElement>(null);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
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
    if (!formData.password) newErrors.password = "Password is required";
    if (formData.password && formData.password.length < 6) newErrors.password = "Password must be at least 6 characters";
    if (!formData.shift) newErrors.shift = "Shift is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error("Please fill in all required fields", { id: "add-staff-val" });
      
      // Auto-focus the first error field
      if (newErrors.fullName) fullNameRef.current?.focus();
      else if (newErrors.email) emailRef.current?.focus();
      else if (newErrors.phone) phoneRef.current?.focus();
      else if (newErrors.password) passwordRef.current?.focus();
      else if (newErrors.shift) shiftRef.current?.focus();
      
      return;
    }

    setIsSubmitting(true);
    try {
      await dispatch(addStaff(formData)).unwrap();
      await dispatch(fetchStaff({}));
      toast.success("Staff added successfully!");
      onClose();
    } catch (error) {
      console.error("Failed to add staff:", error);
      toast.error("Failed to add staff");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-3xl rounded-3xl bg-white shadow-lg max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-6 overflow-y-auto custom-scrollbar">
        <div className="flex items-center justify-between pb-3">
          <div className="flex gap-4">
            <div className="bg-[#4F39F6] w-9 h-9 rounded-xl flex items-center justify-center">
              <img src={add} alt="" className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Add Staff</h2>
              <p className="text-sm text-gray-500">
                Fill in the details below to add a new staff member to the system.
              </p>
            </div>
          </div>

          <button onClick={onClose}>
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>
        <h3 className="mt-4 font-semibold text-sm">Basic Information</h3>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              ref={fullNameRef}
              value={formData.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
              placeholder="Enter full name"
              className={`mt-1 w-full rounded-lg px-4 py-3 text-sm transition-all ${errors.fullName ? 'bg-red-50 border border-red-500' : 'bg-[#F9FAFB]'}`}
            />
            {errors.fullName && <p className="text-red-500 text-[10px] font-bold mt-1 uppercase">{errors.fullName}</p>}
          </div>

          <div>
            <label className="text-sm font-medium">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              ref={emailRef}
              type="email"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder="staff@example.com"
              className={`mt-1 w-full rounded-lg px-4 py-3 text-sm transition-all ${errors.email ? 'bg-red-50 border border-red-500' : 'bg-[#F9FAFB]'}`}
            />
            {errors.email && <p className="text-red-500 text-[10px] font-bold mt-1 uppercase">{errors.email}</p>}
          </div>

          <div>
            <label className="text-sm font-medium">
              Phone <span className="text-red-500">*</span>
            </label>
            <input
              ref={phoneRef}
              type="tel"
              value={formData.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              placeholder="1234567890"
              className={`mt-1 w-full rounded-lg px-4 py-3 text-sm transition-all ${errors.phone ? 'bg-red-50 border border-red-500' : 'bg-[#F9FAFB]'}`}
            />
            {errors.phone && <p className="text-red-500 text-[10px] font-bold mt-1 uppercase">{errors.phone}</p>}
          </div>

          <div>
            <label className="text-sm font-medium">
              Password <span className="text-red-500">*</span>
            </label>
            <div className="relative mt-1">
              <input
                ref={passwordRef}
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={(e) => handleChange("password", e.target.value)}
                placeholder="Minimum 6 characters"
                className={`w-full rounded-lg px-4 py-3 pr-10 text-sm transition-all ${errors.password ? 'bg-red-50 border border-red-500' : 'bg-[#F9FAFB]'}`}
              />
              {errors.password && <p className="text-red-500 text-[10px] font-bold mt-1 uppercase">{errors.password}</p>}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-medium">
              Address
            </label>
            <input
              value={formData.address}
              onChange={(e) => handleChange("address", e.target.value)}
              placeholder="Full physical address"
              maxLength={500}
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium">
              Emergency Contact
            </label>
            <input
              type="tel"
              value={formData.emergencyContact}
              onChange={(e) => handleChange("emergencyContact", e.target.value)}
              placeholder="Emergency Phone Number"
              minLength={10}
              maxLength={20}
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>
        </div>
        <h3 className="mt-6 font-semibold text-sm">Work Information</h3>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">
              Department
            </label>
            <input
              value={formData.department}
              disabled
              onChange={(e) => handleChange("department", e.target.value)}
              placeholder="e.g., Circulation"
              minLength={2}
              maxLength={100}
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm disabled:opacity-70 disabled:cursor-not-allowed disabled:bg-gray-200"
            />
          </div>

          <div>
            <label className="text-sm font-medium">
              Shift <span className="text-red-500">*</span>
            </label>
            <select
              ref={shiftRef}
              value={formData.shift}
              onChange={(e) => handleChange("shift", e.target.value)}
              className={`mt-1 w-full rounded-lg px-4 py-3 text-sm transition-all ${errors.shift ? 'bg-red-50 border border-red-500' : 'bg-[#F9FAFB]'}`}
            >
              <option value="" disabled>Select Shift</option>
              {shifts.map(s => (
                <option key={s._id} value={s._id}>{s.name} ({s.startTime} - {s.endTime})</option>
              ))}
            </select>
            {errors.shift && <p className="text-red-500 text-[10px] font-bold mt-1 uppercase">{errors.shift}</p>}
          </div>

          <div>
            <label className="text-sm font-medium">
              Qualification
            </label>
            <input
              value={formData.qualification}
              onChange={(e) => handleChange("qualification", e.target.value)}
              placeholder="e.g., MLS, BA"
              maxLength={200}
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium">
              Role
            </label>
            <select
              value={formData.role}
              onChange={(e) => handleChange("role", e.target.value)}
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            >
              <option value="staff">Staff</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium">
              Designation
            </label>
            <select
              value={formData.designation}
              onChange={(e) => handleChange("designation", e.target.value)}
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            >
              <option value="Staff">General Staff</option>
              <option value="Cataloguer">Cataloguer (Book Management)</option>
              <option value="Circulation Officer">Circulation Officer (Member & Issues)</option>
              <option value="Accountant">Accountant (Payment Handling)</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium">
              ID Proof Type
            </label>
            <select
              value={formData.idProofType}
              onChange={(e) => handleChange("idProofType", e.target.value)}
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            >
              <option value="">Select Proof Type</option>
              <option value="Aadhar">Aadhar Card</option>
              <option value="PAN">PAN Card</option>
              <option value="License">Driving License</option>
              <option value="VoterID">Voter ID</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium">
              ID Proof Number
            </label>
            <input
              value={formData.idProofNumber}
              onChange={(e) => handleChange("idProofNumber", e.target.value)}
              placeholder="Enter ID number"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-medium">
              Photo URL
            </label>
            <input
              value={formData.photoUrl}
              onChange={(e) => handleChange("photoUrl", e.target.value)}
              placeholder="Paste photo URL or link"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row justify-end gap-3">

          <button
            onClick={onClose}
            className="rounded-lg border border-[#0000001A] px-4 py-2 text-sm w-full sm:w-auto"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="rounded-lg bg-[#4F39F6] px-4 py-2 text-sm text-white flex items-center justify-center gap-2 w-full sm:w-auto disabled:opacity-50"
          >
            {isSubmitting ? 'Adding...' : 'Add Staff Member'}
          </button>

        </div>

        </div>
      </div>
    </div>
  );
};

export default Addstafbook;