// import view from "../../assets/view.png";
// import edit from "../../assets/edit.png";
// import deletei from "../../assets/delete.png";
// import { useState } from "react";
// import { FONTS } from "../../uiconstants/constants";
// import AddNewMemberModal from "../../components/Dashboard/QuickAction/AddNewMember";
// import EditMember from "../../components/members/EditMember";
// import ViewMemberModal from "../../components/members/ViewMember";

// interface Member {
//   id: number;
//   name: string;
//   email: string;
//   phone: string;
//   activeIssues: number;
//   joined: string;
// }

// const Members = () => {
//   const [search, setSearch] = useState("");
//   const [showAddMember, setShowAddMember] = useState(false);
//   const [showEditModel, setShowEditModel] = useState(false);
//   const [selectedMember, setSelectedMember] = useState<Member | null>(null);
//   const [selectedViewMember, setSelectedViewMember] = useState(false);

//   const members: Member[] = [
//     {
//       id: 1,
//       name: "Arun Kumar",
//       email: "arun@example.com",
//       phone: "+91-9876543210",
//       activeIssues: 1,
//       joined: "15 Jun 2023",
//     },
//     {
//       id: 2,
//       name: "Priya Sharma",
//       email: "priya@example.com",
//       phone: "+91-9876543211",
//       activeIssues: 0,
//       joined: "20 Aug 2023",
//     },
//     {
//       id: 3,
//       name: "Rajesh Verma",
//       email: "rajesh@example.com",
//       phone: "+91-9876543212",
//       activeIssues: 0,
//       joined: "10 Sep 2023",
//     },
//   ];

//   return (
//     <div className="p-6 min-h-screen ">
//       <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6">
//         <input
//           type="text"
//           placeholder="Search members by name, email..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="w-full md:w-96 rounded-lg bg-gray-100 px-4 py-2 text-sm outline-none"
//         />

//         <div className="flex gap-3">
//           <button
//             className="bg-[#4F39F6] text-white px-4 py-2 rounded-lg text-sm"
//             onClick={() => {
//               setShowAddMember(true);
//             }}
//           >
//             + Add Member
//           </button>
//           <button className="bg-[#0A0A0A] text-white px-4 py-2 rounded-lg text-sm">
//             + Issue Book
//           </button>
//         </div>
//         {showAddMember && (
//           <AddNewMemberModal onClose={() => setShowAddMember(false)} />
//         )}
//       </div>

//       <div className="bg-white rounded-xl shadow-sm overflow-hidden">
//         <table className="min-w-full text-sm">
//           <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
//             <tr>
//               <th className="px-6 py-4 text-left">Member ID</th>
//               <th className="px-6 py-4 text-left">Name</th>
//               <th className="px-6 py-4 text-left">Email</th>
//               <th className="px-6 py-4 text-left">Phone</th>
//               <th className="px-6 py-4 text-left">Active Issues</th>
//               <th className="px-6 py-4 text-left">Joined</th>
//               <th className="px-6 py-4 text-left">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-gray-200">
//             {members.map((member) => (
//               <tr key={member.id} >
//                 <td className="px-6 py-4 text-[#0A0A0A]">{member.id}</td>

//                 <td
//                   className="px-6 py-4 font-semibold text-[#0A0A0A]"
//                   style={{ ...FONTS.Boldtext }}
//                 >
//                   {member.name}
//                 </td>

//                 <td className="px-6 py-4 text-gray-500">{member.email}</td>

//                 <td className="px-6 py-4 text-gray-500">{member.phone}</td>

//                 <td className="px-6 py-4">
//                   {member.activeIssues > 0 ? (
//                     <span className="bg-[#FFF7ED]   text-xs px-5 py-1 rounded">
//                       {member.activeIssues}
//                     </span>
//                   ) : (
//                     <span className="bg-[#F0FDF4]  text-xs px-3 py-1 rounded-full">
//                       None
//                     </span>
//                   )}
//                 </td>

//                 <td className="px-6 py-4 text-gray-500">{member.joined}</td>

//                 {/* Actions */}
//                 <td className="px-6 py-4">
//                   <div className="flex gap-2">
//                     <button className="p-2 rounded-lg border border-[#0000001A]">
//                       <img
//                       src={view}
//                       alt="view"
//                       className="h-4 w-4 cursor-pointer"
//                       onClick={() => {
//                         setSelectedMember(member);
//                         setSelectedViewMember(true);
//                       }}
//                     />
//                     </button>
//                     <button
//                       className="p-2 border border-[#0000001A] rounded-lg"
//                       onClick={() => {
//                         setSelectedMember(member);
//                         setShowEditModel(true);
//                       }}
//                     >
//                       <img src={edit} alt="edit" className="h-4 w-4" />
//                     </button>

//                     <button className="p-2 border border-[#0000001A] rounded-lg ">
//                       <img src={deletei} alt="delete" className="w-4 h-4" />
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//       {showEditModel && selectedMember && (
//         <EditMember
//           member={selectedMember}
//           onClose={() => {
//             setShowEditModel(false);
//             setSelectedMember(null);
//           }}
//         />
//       )}
//         {selectedViewMember && selectedMember && (
//         <ViewMemberModal
//           member={selectedMember}
//           onClose={() => {
//             setShowEditModel(false);
//             setSelectedMember(null);
//           }}
//         />
//       )}
//     </div>
//   );
// };

// export default Members;

import { useState } from "react";
import ViewMemberModal, { type Member } from "../../components/members/ViewMember";
import view from "../../assets/view.png";
import edit from "../../assets/edit.png";
import deletei from "../../assets/delete.png";
import AddNewMemberModal from "../../components/Dashboard/QuickAction/AddNewMember";
import EditMember from "../../components/members/EditMember";
import DeleteMemberModal from "../../components/members/DeleteMember";

const members: Member[] = [
  {
    id: 1,
    memberId: "2026001",
    name: "Arun Kumar",
    email: "arun@example.com",
    phone: "+91-9876543210",
    joined: "15 Jun 2023",
    issuedBooks: [
      {
        id: 2,
        title: "Operating Systems",
        author: "Abraham Silberschatz",
        rack: "03",
        issueDate: "2026-01-15",
        dueDate: "2026-01-25",  
        issueType: "Take Home",
        status: "Active",
      },
    ],
  },
  {
    id: 2,
    memberId: "2026002",
    name: "Priya Sharma",
    email: "priya@example.com",
    phone: "+91-9876543211",
    joined: "20 Aug 2023",
    issuedBooks: [],
  },
  {
    id: 3,
    memberId: "2026003",
    name: "Rajesh Verma",
    email: "rajesh@example.com",
    phone: "+91-9876543212",
    joined: "10 Sep 2023",
    issuedBooks: [],
  },
];

const Members = () => {
  const [search, setSearch] = useState("");
  const [viewMember, setViewMember] = useState<Member | null>(null);
  const [editMember, setEditMember] = useState<Member| null>(null)
  const [showAddMember, setShowAddMember] = useState(false);
  const [deleteModal, setDeleteModal] = useState<Member | null>(null)

  const filtered = members.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 min-h-screen">
      {/* Top bar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6">
        <input
          type="text"
          placeholder="Search members by name, email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-96 rounded-lg bg-gray-100 px-4 py-2 text-sm outline-none"
        />
        <div className="flex gap-3">
         <button
            className="bg-[#4F39F6] text-white px-4 py-2 rounded-lg text-sm"
            onClick={() => {
              setShowAddMember(true);
            }}
          >
            + Add Member
          </button>
          <button className="bg-[#0A0A0A] text-white px-4 py-2 rounded-lg text-sm">
            + Issue Book
          </button>
        </div>
          {showAddMember && (
          <AddNewMemberModal onClose={() => setShowAddMember(false)} />
        )}
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
            <tr>
              <th className="px-6 py-4 text-left">Member ID</th>
              <th className="px-6 py-4 text-left">Name</th>
              <th className="px-6 py-4 text-left">Email</th>
              <th className="px-6 py-4 text-left">Phone</th>
              <th className="px-6 py-4 text-left">Active Issues</th>
              <th className="px-6 py-4 text-left">Joined</th>
              <th className="px-6 py-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filtered.map((member) => {
              const activeCount =
                member.issuedBooks?.filter((b) => b.status === "Active").length ?? 0;

              return (
                <tr key={member.id}>
                  <td className="px-6 py-4 text-[#0A0A0A]">{member.memberId ?? member.id}</td>
                  <td className="px-6 py-4 font-semibold text-[#0A0A0A]">{member.name}</td>
                  <td className="px-6 py-4 text-gray-500">{member.email}</td>
                  <td className="px-6 py-4 text-gray-500">{member.phone}</td>
                  <td className="px-6 py-4">
                    {activeCount > 0 ? (
                      <span className="bg-[#FFF7ED] text-orange-600 text-xs px-5 py-1 rounded">
                        {activeCount}
                      </span>
                    ) : (
                      <span className="bg-[#F0FDF4] text-green-600 text-xs px-3 py-1 rounded-full">
                        None
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-gray-500">{member.joined}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        className="p-2 rounded-lg border border-[#0000001A] hover:bg-gray-50"
                        onClick={() => setViewMember(member)}
                        title="View member"
                      >
                        <img src={view} alt="" className="h-4 w-4"/>
                      </button>
                      <button className="p-2 border border-[#0000001A] rounded-lg hover:bg-gray-50"
                      onClick={()=> setEditMember(member)}
                      >   
                        <img src={edit} alt="" className="h-4 w-4" />
                      </button>
                      
                      <button className="p-2 border border-[#0000001A] rounded-lg hover:bg-gray-50"
                      onClick={()=> setDeleteModal(member)}
                      >
                       
                        <img src={deletei} alt=""  className="h-4 w-4 "/>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {viewMember && (
        <ViewMemberModal
          member={viewMember}
          onClose={() => setViewMember(null)}
          finePerDay={5}
        />
      )}
        {editMember && (
        <EditMember
          member={editMember}
          onClose={() => setEditMember(null)}
        />
      )}
      {deleteModal && (
        <DeleteMemberModal
          member={deleteModal}
          onClose={() => setDeleteModal(null)}
        />
      )}
    </div>
  );
};

export default Members;