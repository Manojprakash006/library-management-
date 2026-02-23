import { FONTS } from "../../uiconstants/constants";
import clock from "../../assets/blueclock.png";
import view from "../../assets/login/view.png";
import RescentIssueview from "./QuickAction/Issuebook";
import { useState } from "react";
const recentIssues = [
  {
    id: 1,
    title: "Operating Systems",
    name: "Arun Kumar",
    email: "arun@example.com",
    due: "29 Jan",
  },
  {
    id: 2,
    title: "Operating Systems",
    name: "Arun Kumar",
    email: "arun@example.com",
    due: "29 Jan",
  },
  {
    id: 3,
    title: "Operating Systems",
    name: "Arun Kumar",
    email: "arun@example.com",
    due: "29 Jan",
  },
];
const RecentIssues = () => {
    const [showRescentIssueview, setRescentIssueview]=useState(false);
  
  return (
    <>
    <div className=" rounded-xl bg-white p-4  border-[#0000001A] border">
          <div className="mb-4 flex items-center gap-2">
            <img src={clock} alt="clock" className="h-5 w-5" />
            <p style={{ ...FONTS.model.subheader }}>Recent Issues</p>
          </div>

          <div className="space-y-4">
            {recentIssues.map((issue) => (
              <div
                key={issue.id}
                className="flex flex-col gap-3 rounded-lg  border-[#0000001A] bg-[#F9FAFB] border p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h2
                    className="text-[#312C85]"
                    style={{ ...FONTS.dashboard.header }}
                  >
                    {issue.title}
                  </h2>
                  <div className="flex gap-3" style={{ ...FONTS.smalltext }}>
                    <p className="text-sm text-gray-600">{issue.name}</p>
                    <p className="text-sm text-gray-500">{issue.email}</p>
                  </div>
                  <p
                    className="text-sm text-gray-500"
                    style={{ ...FONTS.smalltext }}
                  >
                    ID: {issue.id}
                  </p>
                </div>
                <div
                  className="flex items-center gap-4"
                  style={{ ...FONTS.smalltext }}
                >
                  <span className="rounded-full bg-white px-3 py-1  border-[#0000001A] border text-gray-700">
                    Due: {issue.due}
                  </span>
                  <button
                  onClick={() => {
                   setRescentIssueview(true);}} 
                   className="rounded-lg p-2 hover:bg-gray-100 border-[#0000001A] border bg-white ">
                    <img src={view} alt="view" className="h-5 w-5 " />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
              {showRescentIssueview && <RescentIssueview onClose={() => setRescentIssueview(false)} />}

    </>
  )
}

export default RecentIssues