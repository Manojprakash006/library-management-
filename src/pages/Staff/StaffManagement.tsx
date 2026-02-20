import { useState } from "react";
import { FONTS } from "../../uiconstants/constants";

import userIcon from "../../assets/users.png";
import activeIcon from "../../assets/staff/Icon (2).png";
import inactiveIcon from "../../assets/staff/Icon (3).png";
import deptIcon from "../../assets/staff/Icon (4).png";
import filterIcon from "../../assets/staff/Icon (5).png";
import Inactivestaff from "../../components/staff/Inactivestaff";
import EditStaffbook from "../../components/staff/Editstaffbook";
import Addstafbook from "../../components/staff/Addstaffbook";
import Viewstaffbook from "../../components/staff/Viewstaffbook";
import DeleteStaffbooks from "../../components/staff/Deletestaffbook";
import view from "../../assets/view.png";
import edit from "../../assets/edit.png";
import deletei from "../../assets/delete.png";

const staffData = [
  {
    id: "STAFF001",
    name: "John Smith",
    email: "john.smith@library.com",
    phone: "+91-9876543220",
    department: "Cataloging",
    shift: "Morning",
    joinDate: "15 Jan 2023",
    lastActive: "27 Jan 2026",
    status: "active",
  },
  {
    id: "STAFF002",
    name: "John Smith",
    email: "john.smith@library.com",
    phone: "+91-9876543220",
    department: "Reference Services",
    shift: "Afternoon",
    joinDate: "15 Jan 2023",
    lastActive: "27 Jan 2026",
    status: "active",
  },
  {
    id: "STAFF003",
    name: "John Smith",
    email: "john.smith@library.com",
    phone: "+91-9876543220",
    department: "Reference Services",
    shift: "Afternoon",
    joinDate: "15 Jan 2023",
    lastActive: "27 Jan 2026",
    status: "Inactive",
  },
  {
    id: "STAFF004",
    name: "John Smith",
    email: "john.smith@library.com",
    phone: "+91-9876543220",
    department: "Reference Services",
    shift: "Afternoon",
    joinDate: "15 Jan 2023",
    lastActive: "27 Jan 2026",
    status: "active",
  },
  {
    id: "STAFF005",
    name: "John Smith",
    email: "john.smith@library.com",
    phone: "+91-9876543220",
    department: "Reference Services",
    shift: "Afternoon",
    joinDate: "15 Jan 2023",
    lastActive: "27 Jan 2026",
    status: "Inactive",
  },
];

const StaffManagement = () => {
  const [showAddstaffBook, setShowAddBook] = useState(false);
  const [showViewstaffbook, setshowviewbook] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<any>(null);
  const [showInactiveStaff, setShowInactiveStaff] = useState(false);
const [showEditstaffbook,setshowEditstaffbook]=useState(false);
const [showDeletestaffbooks,setDeletestaffbook]=useState(false);

  return (
    <div className="p-6 min-h-screen bg-white" >

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 style={{ ...FONTS.header }}>Staff Management</h1>
          <p className="text-gray-500">Manage your library staff members</p>
        </div>

        <div className="flex gap-3">
          <button
            className="bg-[#6D5DF6] text-white px-4 py-2 rounded-lg text-sm"
            onClick={() => setShowAddBook(true)}
          >
            + Add Staff
          </button>

          <button className="bg-black text-white px-4 py-2 rounded-lg text-sm">
            + Issue Book
          </button>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">

        <div className="bg-[#6366F1] p-4 rounded-xl text-white flex justify-between">
          <div>
            <p>Total Staff</p>
            <h2 className="text-2xl font-bold">9</h2>
          </div>
          <img src={userIcon} className="h-10 w-10" />
        </div>

        <div className="bg-[#22C55E] p-4 rounded-xl text-white flex justify-between">
          <div>
            <p>Active Staff</p>
            <h2 className="text-2xl font-bold">7</h2>
          </div>
          <img src={activeIcon} className="h-10 w-10" />
        </div>

        <div className="bg-[#EF4444] p-4 rounded-xl text-white flex justify-between">
          <div>
            <p>Inactive Staff</p>
            <h2 className="text-2xl font-bold">2</h2>
          </div>
          <img src={inactiveIcon} className="h-10 w-10" />
        </div>

        <div className="bg-[#A855F7] p-4 rounded-xl text-white flex justify-between">
          <div>
            <p>Departments</p>
            <h2 className="text-2xl font-bold">6</h2>
          </div>
          <img src={deptIcon} className="h-10 w-10" />
        </div>

      </div>

      {/* Filters */}
      <div className="p-4 rounded-xl mb-4 border border-gray-200">

        <div className="flex items-center gap-2 mb-3">
          <img src={filterIcon} className="h-4 w-4" />
          <p className="font-semibold">Filters & Search</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <select className="border border-gray-200 bg-gray-100 p-2 rounded-lg">
            <option>All Departments</option>
          </select>

          <select className="border border-gray-200 bg-gray-100 p-2 rounded-lg">
            <option>All Shifts</option>
          </select>

          <input
            type="text"
            placeholder="Search by name, ID, email, or phone..."
            className="border border-gray-200 bg-gray-100 p-2 rounded-lg outline-none"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-3 mb-4 bg-gray-100 px-4 py-2 rounded-full w-fit">
        <button className="bg-white px-3 py-1 rounded-full text-sm">
          All Staff (9)
        </button>
        <button className="px-3 py-1 text-sm">Active (7)</button>
        <button className="px-3 py-1 text-sm">Inactive (2)</button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl overflow-x-auto">

        <table className="w-full text-sm">
          <thead className="text-gray-500">
            <tr>
              <th className="p-3 text-left">Staff ID</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Phone</th>
              <th className="p-3 text-left">Department</th>
              <th className="p-3 text-left">Shift</th>
              <th className="p-3 text-left">Join Date</th>
              <th className="p-3 text-left">Last Active</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {staffData.map((staff) => (
              <tr key={staff.id} className="border border-gray-300">

                <td className="p-3">{staff.id}</td>

                <td className="p-3 flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-purple-500 text-white flex items-center justify-center text-sm">
                    JS
                  </div>
                  {staff.name}
                </td>

                <td className="p-3">{staff.email}</td>
                <td className="p-3">{staff.phone}</td>

                <td className="p-3">
                  <span className="border border-gray-300 px-2 py-1 rounded-full text-xs">
                    {staff.department}
                  </span>
                </td>

                <td className="p-3">
                  <span className="border border-gray-300 px-2 py-1 rounded-full text-xs">
                    {staff.shift}
                  </span>
                </td>

                <td className="p-3  ">{staff.joinDate}</td>

                <td className="p-3 ">
                  {staff.lastActive}
                  <span className=" flex bg-black text-white px-2 py-1 rounded-full text-xs">
                    Today
                  </span>
                </td>

                <td className="p-3">
                  <span className="bg-black text-white px-2 py-1 rounded-full text-xs">
                  {staff.status}
                  </span>
                 
                </td>

                <td className="p-3">
                  <div className="flex gap-4">
                    <img
  src={view}
  className="h-4 w-4 cursor-pointer"
  onClick={() => {
    setSelectedStaff(staff);

    if (staff.status === "Inactive") {
      setShowInactiveStaff(true);
    } else {
      setshowviewbook(true);
    }
  }}
/>

                    <img src={edit} className="h-4 w-4 cursor-pointer"
                                onClick={() => setshowEditstaffbook(true)}/>
                    <img src={deletei} className="h-4 w-4 cursor-pointer" 
                    onClick={() => setDeletestaffbook(true)}/>
                  </div>
                </td>

              </tr>
            ))}
          </tbody>
        </table>

      </div>

      {/* Modals */}
      {showAddstaffBook && (
        <Addstafbook onClose={() => setShowAddBook(false)} />
      )}
     {showEditstaffbook&&(
      <EditStaffbook onClose={()=>setshowEditstaffbook(false)}/>
     )}

     {showDeletestaffbooks &&(
      <DeleteStaffbooks onClose={()=>setDeletestaffbook(false)}/>
     )} 

    {showViewstaffbook && selectedStaff && (
  <Viewstaffbook
    onClose={() => setshowviewbook(false)}/>
)}

{showInactiveStaff && selectedStaff && (
  <Inactivestaff
    onClose={() => setShowInactiveStaff(false)}/>
)}


    </div>
  );
};

export default StaffManagement;
