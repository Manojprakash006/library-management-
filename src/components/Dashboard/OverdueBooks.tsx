import { useState } from "react";
import view from "../../assets/login/view.png";
import overdue from "../../assets/overdue.png";
import { FONTS } from "../../uiconstants/constants";
import OverdueIssueView from "./QuickAction/Overduedetailpage";
const overdueBooks = [
  {
    id: 1,
    title: "Mechanical Engineering Handbook",
    name: "Arun Kumar",
    number: 888989898,
    fine: 40,
    days: 8,
  },
];
const OverdueBooks = () => {
       const [showOverdueIssueView, setOverdueIssueView] = useState(false);
  
  return (
    <>
       <div className="rounded-xl border border-red-200 p-4">
          <div className="mb-4 flex items-center gap-2 text-red-600">
            <img src={overdue} alt="overdue" className="h-5 w-5" />
            <p style={{ ...FONTS.model.subheader }}>Overdue Books</p>
          </div>
          <div className="space-y-4">
            {overdueBooks.map((book) => (
              <div
                key={book.id}
                className="flex flex-col gap-3 rounded-lg border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h2
                    className="font-semibold text-red-800"
                    style={{ ...FONTS.dashboard.header }}
                  >
                    {book.title}
                  </h2>
                  <div className="flex gap-3">
                    <p
                      className="text-sm text-red-700"
                      style={{ ...FONTS.smalltext }}
                    >
                      {book.name}
                    </p>
                    
                    <p
                      className="text-sm text-red-600"
                      style={{ ...FONTS.smalltext }}
                    >
                      {book.number}
                    </p>
                  </div>

                  <div className="mt-1 flex flex-wrap gap-2 text-sm text-[#E7000B]">
                    <span>Fine: ₹{book.fine}</span>
                    <span>•</span>
                    <span>ID: {book.id}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="rounded-xl bg-[#D4183D] px-3 py-1 text-sm font-medium text-white">
                    {book.days} days
                  </span>

                  <button 
               onClick={() => setOverdueIssueView(true)}
                  className="rounded-md bg-white p-2 hover:bg-red-50 border-[#0000001A] border ">
                    <img src={view} alt="view" className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
         {showOverdueIssueView &&(
        <OverdueIssueView
        onClose={()=>setOverdueIssueView(false)}/>
      )}
    </>
  )
}

export default OverdueBooks