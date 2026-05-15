import { X } from "lucide-react";
import { useState, useRef } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store/store";
import { editMember, fetchMembers } from "../../store/slices/membersSlice";
import type { Member } from "../../types/Types";
import print from "../../assets/print.png";
import add from "../../assets/addnew.png";
import toast from "react-hot-toast";

interface EditMemberModalProps {
  member: Member;
  onClose: () => void;
}

const EditMember: React.FC<EditMemberModalProps> = ({ member, onClose }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [formData, setFormData] = useState({
    name: member.name || '',
    email: member.email || '',
    phone: member.phone || '',
    address: member.address || '',
  });
  const [errors, setErrors] = useState<any>({});

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const [isSaving, setIsSaving] = useState(false);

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

  const handleSave = async () => {
    const newErrors: any = {};
    if (!formData.name.trim()) newErrors.name = "Full Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone number must be exactly 10 digits";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error("Please fill in all required fields", { id: "edit-member-val" });
      
      if (newErrors.name) nameRef.current?.focus();
      else if (newErrors.email) emailRef.current?.focus();
      else if (newErrors.phone) phoneRef.current?.focus();
      
      return;
    }

    setIsSaving(true);
    try {
      await dispatch(editMember({
        id: member._id,
        data: formData
      })).unwrap();
      await dispatch(fetchMembers({}));
      toast.success("Member updated successfully!");
      onClose();
    } catch (error) {
      console.error("Failed to update member:", error);
      toast.error("Failed to update member");
    } finally {
      setIsSaving(false);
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
                Edit Member
              </h2>
              <p className="text-sm text-gray-500">Update member details</p>
            </div>
          </div>

          <button onClick={onClose}>
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 ">
          <div className="md:col-span-2">
            <label className="text-sm font-medium">
              Member ID <span className="text-red-500">*</span>
            </label>
            <input
              value={member.memberId || member._id}
              disabled
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm" />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm font-medium">Full Name <span className="text-red-500">*</span></label>
            <input
              ref={nameRef}
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="Enter full name"
              className={`mt-1 w-full rounded-lg px-4 py-3 text-sm transition-all ${errors.name ? 'bg-red-50 border border-red-500' : 'bg-[#F9FAFB]'}`}
            />
            {errors.name && <p className="text-red-500 text-[10px] font-bold mt-1 uppercase">{errors.name}</p>}
          </div>
          <div className="md:col-span-2">
            <label className="text-sm font-medium">
              Email<span className="text-red-500">*</span>
            </label>
            <input
              ref={emailRef}
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="Enter email"
              className={`mt-1 w-full rounded-lg px-4 py-3 text-sm transition-all ${errors.email ? 'bg-red-50 border border-red-500' : 'bg-[#F9FAFB]'}`}
            />
            {errors.email && <p className="text-red-500 text-[10px] font-bold mt-1 uppercase">{errors.email}</p>}
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-medium">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              ref={phoneRef}
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              placeholder="Enter phone number"
              className={`mt-1 w-full rounded-lg px-4 py-3 text-sm transition-all ${errors.phone ? 'bg-red-50 border border-red-500' : 'bg-[#F9FAFB]'}`}
            />
            {errors.phone && <p className="text-red-500 text-[10px] font-bold mt-1 uppercase">{errors.phone}</p>}
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-medium">
              Address
            </label>
            <input
              value={formData.address}
              onChange={(e) => handleChange('address', e.target.value)}
              placeholder="Enter address"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-medium ">
              Membership Date
            </label>
            <input
              value={member.joined || member.memberSince || member.createdAt || ''}
              disabled
              className="mt-1 w-full rounded-lg bg-[#F3F3F5] px-4 py-3 text-sm"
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
            onClick={handleSave}
            disabled={isSaving}
            className="rounded-lg bg-[#4F39F6] px-4 py-2 text-sm text-white flex items-center justify-center gap-2 w-full sm:w-auto disabled:opacity-50">
            <img src={print} alt="" className="h-5 w-5" />
            {isSaving ? 'Saving...' : 'Update Member'}
          </button>
        </div>
        </div>
      </div>
    </div>
  );
};

export default EditMember;
