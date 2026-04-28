import { FONTS } from "../../uiconstants/constants";
import clock from "../../assets/blueclock.png";
import view from "../../assets/login/view.png";
import RescentIssueview from "./QuickAction/Issuebook";
import { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../../store/store";
import { fetchRecentBooks } from "../../store/slices/dashboardSlice";

const RecentIssues = () => {
  const [showRescentIssueview, setRescentIssueview] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState<any>(null);
  const dispatch = useDispatch<AppDispatch>();
  const { recentBooks, isLoading } = useSelector((state: RootState) => state.dashboard);
  
  useEffect(() => {
    // Only fetch if data doesn't exist
    if (!recentBooks) {
      dispatch(fetchRecentBooks());
    }
  }, [dispatch, recentBooks]);

  const recentIssues = recentBooks || [];

  const handleViewClick = (issue: any) => {
    setSelectedIssue(issue);
    setRescentIssueview(true);
  };

  const handleClose = () => {
    setRescentIssueview(false);
    setSelectedIssue(null);
  };

  return (
    <>
      <div className="rounded-xl bg-white p-4 border-[#0000001A] border">
        <div className="mb-4 flex items-center gap-2">
          <img src={clock} alt="clock" className="h-5 w-5" />
          <p style={{ ...FONTS.model.subheader }}>Recent Issues</p>
        </div>

        <div className="space-y-4 h-[400px] overflow-y-auto pr-1">
          {(isLoading || recentBooks === null) && (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex flex-col gap-3 rounded-lg border-[#0000001A] bg-[#F9FAFB] border p-4 sm:flex-row sm:items-center sm:justify-between animate-pulse">
                  <div className="space-y-2">
                    <div className="h-4 w-48 bg-gray-200 rounded"></div>
                    <div className="flex gap-3">
                      <div className="h-3 w-24 bg-gray-100 rounded"></div>
                      <div className="h-3 w-32 bg-gray-100 rounded"></div>
                    </div>
                    <div className="h-3 w-20 bg-gray-100 rounded mt-1"></div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="h-7 w-32 bg-gray-200 rounded-full"></div>
                    <div className="h-9 w-9 bg-gray-200 rounded-lg"></div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!isLoading && recentBooks !== null && recentIssues.length === 0 && (
            <p className="text-gray-500 text-center py-4">No recent issues found</p>
          )}
          {recentIssues.slice(0, 5).map((issue, index) => (
            <div
              key={issue._id || issue.id || `${issue.book.bookId || issue.book._id}-${index}`}
              className="flex flex-col gap-3 rounded-lg border-[#0000001A] bg-[#F9FAFB] border p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h2
                  className="text-[#312C85]"
                  style={{ ...FONTS.dashboard.header }}
                >
                  {issue.book.title}
                </h2>
                <div className="flex gap-3" style={{ ...FONTS.smalltext }}>
                  <p className="text-sm text-gray-600">{issue.member.name}</p>
                  <p className="text-sm text-gray-500">{issue.member.email}</p>
                </div>
                <p
                  className="text-sm text-gray-500"
                  style={{ ...FONTS.smalltext }}
                >
                  ID: {issue.book.bookId || issue.book._id || 'N/A'}
                </p>
              </div>
              <div
                className="flex items-center gap-4"
                style={{ ...FONTS.smalltext }}
              >
                <span className={`rounded-full px-3 py-1 border border-[#0000001A] text-sm ${issue.issueType === 'Reading Inside Library' ? 'bg-blue-50 text-blue-700' : 'bg-white text-gray-700'}`}>
                  {issue.issueType === 'Reading Inside Library' 
                    ? 'Reading Inside Library' 
                    : `Due: ${new Date(issue.dueDate).toLocaleDateString()}`}
                </span>
                <button
                  onClick={() => handleViewClick(issue)}
                  className="rounded-lg p-2 hover:bg-gray-100 border-[#0000001A] border bg-white"
                >
                  <img src={view} alt="view" className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      {showRescentIssueview && selectedIssue && (
        <RescentIssueview issue={selectedIssue} onClose={handleClose} />
      )}
    </>
  );
};

export default RecentIssues;