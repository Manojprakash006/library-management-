import { useState } from "react";
import { Zap, PlusCircle, BookPlus } from "lucide-react";
import { FONTS } from "../../uiconstants/constants";
import AddNewBookModal from "../Dashboard/QuickAction/AddNewBook";
import AddNewMemberModal from "./QuickAction/AddNewMember";
import  IssueBook from "../IssueBook/IssueBook";

const quickActions = [
  { id: 1, label: "Add New Book", icon: BookPlus, color: "text-blue-500" },
  { id: 2, label: "Add New Member", icon: PlusCircle, color: "text-green-500" },
  { id: 3, label: "Issue Book", icon: Zap, color: "text-purple-500" },
];

const QuickActions = () => {
  const [showAddBook, setShowAddBook] = useState(false);
  const [showAddMember, setShowAddMember] = useState(false)
  const [showIssueBook, setShowIssueBook]= useState(false)

  return (
    <>
      <div className="rounded-xl border border-[#C6D2FF] bg-white p-4 h-fit">
        <div className="mb-4 flex items-center gap-2">
          <Zap className="h-5 w-5 text-yellow-500 fill-yellow-500" />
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
    className="flex items-center gap-3 rounded-lg border border-gray-200 px-4 py-3 hover:bg-gray-50 transition-colors w-full text-left"
    style={{ ...FONTS.smalltext }}
  >
    <action.icon className={`h-4 w-4 ${action.color}`} />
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
        < IssueBook    onClose={()=> setShowIssueBook(false)}/>
      )}
    </>
  );
};

export default QuickActions;
