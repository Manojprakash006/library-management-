import { use, useState } from "react";
import issue from "../../assets/blackissue.png";
import download from "../../assets/download.png";
import addbtn from "../../assets/addbtn.png";
import quick from "../../assets/speed.png";
import { FONTS } from "../../uiconstants/constants";
import AddNewBookModal from "../Dashboard/QuickAction/AddNewBook";
import AddNewMemberModal from "./QuickAction/AddNewMember";
import IssueBookModal from "./QuickAction/IssueBookModel";

const quickActions = [
  { id: 1, label: "Add New Book", icon: addbtn },
  { id: 2, label: "Add New Member", icon: addbtn },
  { id: 3, label: "Issue Book", icon: issue },
  // { id: 4, label: "Generate Report", icon: download },
];

const QuickActions = () => {
  const [showAddBook, setShowAddBook] = useState(false);
  const [showAddMember, setShowAddMember] = useState(false)
  const [showIssueBook, setShowIssueBook]= useState(false)

  return (
    <>
      <div className="rounded-xl border border-[#C6D2FF] bg-white p-4 h-fit">
        <div className="mb-4 flex items-center gap-2">
          <img src={quick} alt="quick actions" className="h-5 w-5" />
          <p style={{ ...FONTS.model.subheader }}>Quick Actions</p>
        </div>

        <div className="flex flex-col gap-3">
      {quickActions.map((action) => (
  <button
    key={action.id}
    onClick={() => {
      if (action.id === 1) {
        setShowAddBook(true);
      } else if (action.id === 2) {
        setShowAddMember(true);
      } else if (action.id === 3) {
        setShowIssueBook(true);
      }
    }}
    className="flex items-center gap-3 rounded-lg border border-gray-200 px-4 py-3 hover:bg-gray-50"
    style={{ ...FONTS.smalltext }}
  >
    <img src={action.icon} alt={action.label} className="h-4 w-4" />
    {action.label}
  </button>
))}

        </div>
      </div>

      {showAddBook && (
        <AddNewBookModal onClose={() => setShowAddBook(false)} />
      )}
      {showAddMember &&(
        <AddNewMemberModal onClose={()=> setShowAddMember(false)}/>
      )}
       {showIssueBook &&(
        <IssueBookModal onClose={()=> setShowIssueBook(false)}/>
      )}
    </>
  );
};

export default QuickActions;
