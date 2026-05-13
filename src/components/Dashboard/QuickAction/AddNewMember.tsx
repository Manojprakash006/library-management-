import { X } from "lucide-react";
import { useState, useRef } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../../store/store";
import { addMember, fetchMembers } from "../../../store/slices/membersSlice";
import add from "../../../assets/addnew.png";
import toast from "react-hot-toast";

interface AddNewMemberModalProps {
  onClose: () => void;
}

const AddNewMemberModal: React.FC<AddNewMemberModalProps> = ({ onClose }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    address: "",
    password: "member123",
  });
  const [errors, setErrors] = useState<any>({});

  const fullNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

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
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = "Phone number must be exactly 10 digits";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error("Please fill in all required fields", { id: "add-member-val" });
      
      if (newErrors.fullName) fullNameRef.current?.focus();
      else if (newErrors.email) emailRef.current?.focus();
      else if (newErrors.phoneNumber) phoneRef.current?.focus();
      
      return;
    }

    setIsSubmitting(true);
    try {
      await dispatch(addMember(formData)).unwrap();
      await dispatch(fetchMembers({}));
      toast.success("Member added successfully!");
      onClose();
    } catch (error) {
      console.error("Failed to add member:", error);
      toast.error("Failed to add member");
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
              <h2 className="text-lg font-semibold text-gray-900">
                Add New Member
              </h2>
              <p className="text-sm text-gray-500">
                Add a new member to the library
              </p>
            </div>
          </div>

          <button onClick={onClose}>
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">


          <div className="md:col-span-2">
            <label className="text-sm font-medium">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              ref={fullNameRef}
              value={formData.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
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
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="member@example.com"
              className={`mt-1 w-full rounded-lg px-4 py-3 text-sm transition-all ${errors.email ? 'bg-red-50 border border-red-500' : 'bg-[#F9FAFB]'}`}
            />
            {errors.email && <p className="text-red-500 text-[10px] font-bold mt-1 uppercase">{errors.email}</p>}
          </div>
          <div>
            <label className="text-sm font-medium">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              ref={phoneRef}
              type="tel"
              value={formData.phoneNumber}
              onChange={(e) => handleChange('phoneNumber', e.target.value)}
              placeholder="1234567890"
              className={`mt-1 w-full rounded-lg px-4 py-3 text-sm transition-all ${errors.phoneNumber ? 'bg-red-50 border border-red-500' : 'bg-[#F9FAFB]'}`}
            />
            {errors.phoneNumber && <p className="text-red-500 text-[10px] font-bold mt-1 uppercase">{errors.phoneNumber}</p>}
          </div>
          <div className="md:col-span-2">
            <label className="text-sm font-medium">
              Address
            </label>
            <input
              value={formData.address}
              onChange={(e) => handleChange('address', e.target.value)}
              placeholder="Enter full address"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-medium">
              Default Password
            </label>
            <input
              value={formData.password}
              onChange={(e) => handleChange('password', e.target.value)}
              placeholder="Enter default password"
              className="mt-1 w-full rounded-lg bg-[#F3F3F5] px-4 py-3 text-sm"
            />
            <p className="text-xs text-gray-400 mt-1">
              Member can change this password after first login
            </p>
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
            className="rounded-lg bg-[#4F39F6] px-4 py-2 text-sm text-white w-full sm:w-auto disabled:opacity-50">
            {isSubmitting ? 'Adding...' : 'Add Member'}
          </button>
        </div>
        </div>
      </div>
    </div>
  );
};

export default AddNewMemberModal;
