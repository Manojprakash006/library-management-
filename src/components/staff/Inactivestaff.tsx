import React from "react";
import add from "../../assets/addnew.png";
import email from "../../assets/email.png";
import phone from "../../assets/phone.png";
// import date from "../../assets/dateblue.png";
// import user from "../../assets/userblue.png";
import location from "../../assets/viewstaff/Icon (8).png"
import department from"../../assets/viewstaff/Icon (1).png";
import qualification from"../../assets/viewstaff/Icon (2).png";
import shift from "../../assets/viewstaff/Icon (3).png";
import role from "../../assets/viewstaff/Icon (4).png";
import date from "../../assets/viewstaff/Icon (5).png";
import active from "../../assets/viewstaff/Icon (6).png";
import status from "../../assets/viewstaff/Icon (7).png";

type ViewstaffbookProps = {
  onClose: () => void;
};

const Inactivestaff: React.FC<ViewstaffbookProps> = ({ onClose }) => {
  return (
    <div className=" fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-1">

      <div className="w-full max-w-3xl rounded-3xl bg-white p-1 shadow-lg 
                      max-h-[90vh] overflow-y-auto scrollbar-hide">
        {/* Header */}
        <div className="flex items-center gap-3 px-5 py-4 ">
          
   <div className="bg-[#4F39F6] w-9 h-9 rounded-xl flex items-center justify-center">
              <img src={add} alt="" className="h-5 w-5" />
            </div>
          <div className="flex-1">
              
            <p className="font-bold">Add New staff Member</p>
            <p className="text-xs text-gray-400">Fill In The Detial Below to add a new staff member  to the system</p>
   
          </div>

          <button onClick={onClose} className="text-xl">✕</button>
        </div>

        <div className="p-4 space-y-4">

          {/* Contact Information */}
          <div className="border border-gray-300 rounded-xl p-4">
            <p className="font-semibold mb-3">Contact Information</p>

            <div className="grid grid-cols-2 gap-4 text-sm">

              <div>
                <img src={email} alt="email" className="h-4 w-4 mb-1" />
                <p className="text-gray-400 text-xs">Email Address</p>
                <p>john.smith@library.com</p>
              </div>

              <div>
                <img src={phone} alt="phone" className="h-4 w-4 mb-1" />
                <p className="text-gray-400 text-xs">Phone Number</p>
                <p>+91-9876543220</p>
              </div>

              <div>
                <img src={location} alt="address" className=" h-4 w-4 mb-1" />
                <p className="text-gray-400 text-xs">Address</p>
                <p>123 Library Street, Bangalore</p>
              </div>

              <div>
                <img src={phone} alt="emergency" className="h-4 w-4 mb-1" />
                <p className="text-gray-400 text-xs">Emergency Contact</p>
                <p>+91-9876543221</p>
              </div>

            </div>
          </div>

          {/* Professional Details */}
          <div className="border border-gray-300 rounded-xl p-4">
            <p className="font-semibold mb-3">Professional Details</p>

            <div className="grid grid-cols-2 gap-4 text-sm">

              <div>
                <img src={department} alt="department" className="h-4 w-4 mb-1" />
                <p className="text-gray-400 text-xs">Department</p>
                <p>Technical Services</p>
              </div>

              <div>
                <img src={qualification} alt="qualification" className="h-4 w-4 mb-1" />
                <p className="text-gray-400 text-xs">Qualification</p>
                <p>Master of Information Science</p>
              </div>

              <div>
                <img src={shift} alt="shift" className="h-4 w-4 mb-1" />
                <p className="text-gray-400 text-xs">Shift</p>
                <p>Evening</p>
              </div>

              <div>
                <img src={role} alt="role" className="h-4 w-4 mb-1" />
                <p className="text-gray-400 text-xs">Role</p>
                <span className="border border-gray-300 px-2 py-1 rounded-full text-xs">
                  Staff
                </span>
              </div>

            </div>
          </div>

          {/* Employment Status */}
          <div className=" border border-gray-300 rounded-xl p-4">
            <p className="font-semibold mb-3">Employment Status</p>

            <div className="grid grid-cols-3 gap-4 text-sm text-center">

              <div>
                <img src={date} alt="join date" className="h-4 w-4 mx-auto mb-1" />
                <p className="text-gray-400 text-xs">Join Date</p>
                <p>15 Jan 2023</p>
                <p className="text-xs text-gray-400">1108 days (3 years)</p>
              </div>

              <div>
                <img src={active} alt="last active" className="h-4 w-4 mx-auto mb-1" />
                <p className="text-gray-400 text-xs">Last Active</p>
                <p>27 Jan 2026</p>
                <span className="bg-black text-white px-2 py-1 rounded-full text-xs">
                  Active Today
                </span>
              </div>

              <div>
                <img src={status} alt="status" className="h-4 w-4 mx-auto mb-1" />
                <p className="text-gray-400 text-xs">Status</p>
                <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">
                  Active Employee
                </span>
              </div>

            </div>
          </div>

          {/* Activity Summary */}
          <div className="bg-[#F5F6FF] border border-gray-300 rounded-xl p-4">
            <p className="font-semibold mb-3">Activity Summary</p>

            <div className="grid grid-cols-3 text-center">
              <div>
                <p className="text-blue-600 text-xl font-bold">36</p>
                <p className="text-xs text-gray-400">Months</p>
              </div>

              <div>
                <p className="text-purple-600 text-xl font-bold">Inactive</p>
                <p className="text-xs text-gray-400">Status</p>
              </div>

              <div>
                <p className="text-pink-600 text-xl font-bold">E</p>
                <p className="text-xs text-gray-400">Shift</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Inactivestaff;
