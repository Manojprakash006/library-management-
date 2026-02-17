import { X } from "lucide-react";
import print from "../../assets/print.png";
import add from "../../assets/addnew.png";

export type Member = {
  id: number;
  name: string;
  email: string;
  phone: string;
  joined: string;
  memberId?: string;
};
interface AddNewMemberModalProps {
  member?: Member | null;
  onClose: () => void;
  finePerDay?: number;
}

const EditMember: React.FC<AddNewMemberModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div
        className="w-full max-w-3xl rounded-3xl bg-white p-6 shadow-lg 
                      max-h-[90vh] overflow-y-auto scrollbar-hide"
      >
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
              value="BK1769253368226"
              disabled
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm font-medium">Full Name</label>
            <input
              value="Gueto"
              disabled
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm font-medium">
              Email<span className="text-red-500">*</span>
            </label>
            <input
              placeholder="Enter book title"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-medium">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              placeholder="Enter author name"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-medium">
              Address <span className="text-red-500">*</span>
            </label>
            <input
              placeholder="Enter author name"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-medium ">
              Membership Date<span className="text-red-500">*</span>
            </label>
            <input
              placeholder="Enter author name"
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

          <button className="rounded-lg bg-[#4F39F6] px-4 py-2 text-sm text-white flex items-center justify-center gap-2 w-full sm:w-auto">
            <img src={print} alt="" className="h-5 w-5" />
            Update Member
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditMember;
