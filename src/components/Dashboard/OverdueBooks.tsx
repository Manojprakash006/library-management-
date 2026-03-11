import { useState, useEffect, useRef } from "react";
import view from "../../assets/login/view.png";
import overdue from "../../assets/overdue.png";
import { FONTS } from "../../uiconstants/constants";
import OverdueIssueView from "./QuickAction/Overduedetailpage";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../../store/store";
import { fetchOverdueBooks } from "../../store/slices/dashboardSlice";

const OverdueBooks = () => {
  const [showOverdueIssueView, setOverdueIssueView] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState<any>(null);
  const dispatch = useDispatch<AppDispatch>();
  const { overdueBooks } = useSelector((state: RootState) => state.dashboard);
  const hasFetched = useRef(false);

  useEffect(() => {
    console.log('OverdueBooks - overdueBooks from Redux:', overdueBooks);
  }, [overdueBooks]);

  useEffect(() => {
    if (!hasFetched.current) {
      hasFetched.current = true;
      dispatch(fetchOverdueBooks());
    }
  }, [dispatch]);

  const overdueBooksList = overdueBooks || [];

  const handleViewClick = (issue: any) => {
    setSelectedIssue(issue);
    setOverdueIssueView(true);
  };

  const handleClose = () => {
    setOverdueIssueView(false);
    setSelectedIssue(null);
  };

  return (
    <>
      <div className="rounded-xl border border-red-200 p-4">
        <div className="mb-4 flex items-center gap-2 text-red-600">
          <img src={overdue} alt="overdue" className="h-5 w-5" />
          <p style={{ ...FONTS.model.subheader }}>Overdue Books</p>
        </div>
        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1">
          {overdueBooksList.length === 0 && (
            <p className="text-gray-500 text-center py-4">No overdue books found</p>
          )}
          {overdueBooksList.slice(0, 3).map((issue, index) => {
            console.log(`Overdue issue ${index}:`, issue);
            return (
              <div
                key={issue._id || index}
                className="flex flex-col gap-3 rounded-lg border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h2
                    className="font-semibold text-red-800"
                    style={{ ...FONTS.dashboard.header }}
                  >
                    {issue?.book?.title || 'Unknown Title'}
                  </h2>
                  <div className="flex gap-3">
                    <p
                      className="text-sm text-red-700"
                      style={{ ...FONTS.smalltext }}
                    >
                      {issue?.member?.name || 'Unknown'}
                    </p>
                    <p
                      className="text-sm text-red-600"
                      style={{ ...FONTS.smalltext }}
                    >
                      {issue?.member?.email || 'Unknown'}
                    </p>
                  </div>
                  <div className="mt-1 flex flex-wrap gap-2 text-sm text-[#E7000B]">
                    <span>Fine: ₹{issue?.fine || 0}</span>
                    <span>•</span>
                    <span>Book ID: {issue?.book?.bookId || issue?.book?._id || 'N/A'}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="rounded-xl bg-[#D4183D] px-3 py-1 text-sm font-medium text-white">
                    {issue?.daysOverdue || 0} days
                  </span>
                  <button
                    onClick={() => handleViewClick(issue)}
                    className="rounded-md bg-white p-2 hover:bg-red-50 border-[#0000001A] border"
                  >
                    <img src={view} alt="view" className="h-5 w-5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {showOverdueIssueView && selectedIssue && (
        <OverdueIssueView issue={selectedIssue} onClose={handleClose} />
      )}
    </>
  );
};

export default OverdueBooks;