import React from "react";
import type { Staff } from "../../types/Types";
import email from "../../assets/email.png";
import phone from "../../assets/phone.png";
import shiftIcon from "../../assets/viewstaff/Icon (3).png";
import role from "../../assets/viewstaff/Icon (4).png";
import date from "../../assets/viewstaff/Icon (5).png";
import active from "../../assets/viewstaff/Icon (6).png";
import status from "../../assets/viewstaff/Icon (7).png";

type ViewstaffbookProps = {
  staff: Staff;
  onClose: () => void;
};

const Viewstaffbook: React.FC<ViewstaffbookProps> = ({ staff, onClose }) => {

  const initials = staff.fullName?.split(' ').map((n: string) => n[0]).join('').toUpperCase() || '?';
  const joinDate = staff.joinDate || staff.createdAt;
  const isActive = staff.status
      ? staff.status.toLowerCase() === "active"
      : staff.isActive;

  const getWorkDurationDetailed = (date?: string | Date) => {
    if (!date) return "-";

    const join = new Date(date);
    const now = new Date();

    const diffTime = now.getTime() - join.getTime();
    const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    const months = Math.floor(totalDays / 30);
    const remainingDays = totalDays % 30;

    if (months === 0) {
      return `${totalDays} ${totalDays === 1 ? "Day" : "Days"}`;
    }

    if (remainingDays === 0) {
      return `${months} ${months === 1 ? "Month" : "Months"}`;
    }

    return `${months} ${months === 1 ? "Month" : "Months"} ${remainingDays} ${remainingDays === 1 ? "Day" : "Days"}`;
  };

  const workDuration = getWorkDurationDetailed(joinDate);

  return (
    <div className=" fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-1">

      <div className="w-full max-w-3xl rounded-3xl bg-white p-1 shadow-lg 
                      max-h-[90vh] overflow-y-auto scrollbar-hide">
        <div className="flex items-center gap-3 px-5 py-4 ">
          <div className="h-16 w-16 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold overflow-hidden border-2 border-purple-100">
            {staff.photoUrl ? (
              <img src={staff.photoUrl} alt={staff.fullName} className="h-full w-full object-cover" />
            ) : (
              <span className="text-xl">{initials}</span>
            )}
          </div>

          <div className="flex-1">
            <p className="font-bold text-lg">{staff.fullName || staff.name}</p>
            <p className="text-sm text-purple-600 font-medium">{staff.designation || 'Staff'}</p>
            <p className="text-xs text-gray-400">{staff.staffId || staff._id}</p>
            <span className={`mt-1 inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${isActive ? 'bg-green-500 text-white' : 'bg-gray-500 text-white'}`}>
              {isActive ? 'ACTIVE' : 'INACTIVE'}
            </span>
          </div>

          <button onClick={onClose} className="text-xl">✕</button>
        </div>

        <div className="p-4 space-y-4">
          <div className="border border-gray-300 rounded-xl p-4">
            <p className="font-semibold mb-3">Contact Information</p>

            <div className="grid grid-cols-2 gap-4 text-sm">

              <div>
                <img src={email} alt="email" className="h-4 w-4 mb-1" />
                <p className="text-gray-400 text-xs">Email Address</p>
                <p>{staff.email}</p>
              </div>

              <div>
                <img src={phone} alt="phone" className="h-4 w-4 mb-1" />
                <p className="text-gray-400 text-xs">Phone Number</p>
                <p>{staff.phoneNumber || staff.phone || '-'}</p>
              </div>

            </div>
          </div>
          <div className="border border-gray-300 rounded-xl p-4">
            <p className="font-semibold mb-3">Professional Details</p>

            <div className="grid grid-cols-2 gap-4 text-sm">

              <div>
                <img src={shiftIcon} alt="shift" className="h-4 w-4 mb-1" />
                <p className="text-gray-400 text-xs">Shift</p>
                <p>{typeof staff.shift === 'object' ? staff.shift.name : (staff.shift || '-')}</p>
              </div>

              <div>
                <span className="border border-gray-300 px-2 py-1 rounded-full text-xs">
                  {staff.role || 'Staff'}
                </span>
              </div>

              <div>
                <p className="text-gray-400 text-xs">ID Proof ({staff.idProofType || 'N/A'})</p>
                <p className="font-medium">{staff.idProofNumber || '-'}</p>
              </div>

            </div>
          </div>
          <div className=" border border-gray-300 rounded-xl p-4">
            <p className="font-semibold mb-3">Employment Status</p>

            <div className="grid grid-cols-3 gap-4 text-sm text-center">

              <div>
                <img src={date} alt="join date" className="h-4 w-4 mx-auto mb-1" />
                <p className="text-gray-400 text-xs">Join Date</p>
                <p>{joinDate ? new Date(joinDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '-'}</p>
              </div>

              <div>
                <img src={active} alt="last active" className="h-4 w-4 mx-auto mb-1" />
                <p className="text-gray-400 text-xs">Last Active</p>
                <p className="mb-2 mt-1">{staff.lastActive ? new Date(staff.lastActive).toLocaleString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        }) : '-'}</p>
                <span className={`${isActive ? 'bg-green-500' : 'bg-gray-500'} text-white px-2 py-1 rounded-full text-xs`}>
                  {isActive ? 'Active Today' : 'Inactive'}
                </span>
              </div>

              <div>
                <img src={status} alt="status" className="h-4 w-4 mx-auto mb-1" />
                <p className="text-gray-400 text-xs">Status</p>
                <span className={`${isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'} px-2 py-1 rounded-full text-xs`}>
                  {isActive ? 'Active Employee' : 'Inactive Employee'}
                </span>
              </div>

            </div>
          </div>
          <div className="bg-[#F5F6FF] border border-gray-300 rounded-xl p-4">
            <p className="font-semibold mb-3">Activity Summary</p>

            <div className="grid grid-cols-3 text-center">
              <div>
                <p className="text-blue-600 text-xl font-bold">{workDuration}</p>
                <p className="text-xs text-gray-400">Worked Duration</p>
              </div>

              <div>
                <p className="text-purple-600 text-xl font-bold">{isActive ? 'Active' : 'Inactive'}</p>
                <p className="text-xs text-gray-400">Status</p>
              </div>

              <div>
                <p className="text-pink-600 text-xl font-bold">
                  {typeof staff.shift === 'object' ? staff.shift.name : (staff.shift || '-')}
                </p>
                <p className="text-xs text-gray-400">Shift</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Viewstaffbook;
