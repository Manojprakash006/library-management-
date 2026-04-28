import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../../store/store";
import { 
  fetchRecentBooks, 
  fetchOverdueBooks, 
  fetchPendingRequests 
} from "../../store/slices/dashboardSlice";
import { COLORS, FONTS } from "../../uiconstants/constants";
import RecentIssues from "../../components/Dashboard/RecentIssues";
import OverdueBooks from "../../components/Dashboard/OverdueBooks";
import QuickActions from "../../components/Dashboard/QuickActions";
import { Pending } from "../../components/Dashboard/Pending";
import IssueBook from "../../components/IssueBook/IssueBook";
import add from "../../assets/add.png";

const OverView = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { recentBooks, overdueBooks, pendingRequests } = useSelector((state: RootState) => state.dashboard);
  const [issueModal, setIssueModal] = useState(false);

  useEffect(() => {
    if (!recentBooks) dispatch(fetchRecentBooks());
    if (!overdueBooks) dispatch(fetchOverdueBooks());
    if (!pendingRequests) dispatch(fetchPendingRequests());
  }, [dispatch, recentBooks, overdueBooks, pendingRequests]);

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
        <h1 style={{ ...FONTS.header }}>Dashboard Overview</h1>
        <div className="flex gap-3">
          <button
            onClick={() => setIssueModal(true)}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
            style={{ ...FONTS.model.subheader, background: COLORS.primary }}
          >
            <img src={add} alt="add" className="h-4 w-4" />
            Issue Book
          </button>
        </div>
      </div>

      {/* Components Grid - Internal Skeletons handle the loading state */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 mb-3">
        <RecentIssues />
        <OverdueBooks />
        <QuickActions />
        <Pending />
      </div>

      {issueModal && (
        <IssueBook onClose={() => setIssueModal(false)} />
      )}
    </>
  );
};

export default OverView;
