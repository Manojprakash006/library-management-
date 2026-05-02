import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../../store/store";
import { 
  fetchRecentBooks, 
  fetchOverdueBooks, 
  fetchPendingRequests,
  fetchStatCards
} from "../../store/slices/dashboardSlice";
import { COLORS, FONTS } from "../../uiconstants/constants";
import RecentIssues from "../../components/Dashboard/RecentIssues";
import OverdueBooks from "../../components/Dashboard/OverdueBooks";
import QuickActions from "../../components/Dashboard/QuickActions";
import { Pending } from "../../components/Dashboard/Pending";
import { Plus } from "lucide-react";
import { socketService } from "../../services/socketService";
import IssueBook from "../../components/IssueBook/IssueBook";

const OverView = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { recentBooks, overdueBooks, pendingRequests } = useSelector((state: RootState) => state.dashboard);
  const { books } = useSelector((state: RootState) => state.books);
  const { members } = useSelector((state: RootState) => state.members);
  const [issueModal, setIssueModal] = useState(false);
  const [hasFetched, setHasFetched] = useState(false);

  useEffect(() => {
    const loadDashboardData = async () => {
      if (hasFetched) return;
      setHasFetched(true);

      const promises = [];
      if (!recentBooks) promises.push(dispatch(fetchRecentBooks()));
      if (!overdueBooks) promises.push(dispatch(fetchOverdueBooks()));
      if (!pendingRequests) promises.push(dispatch(fetchPendingRequests()));
      
      // Fetch lookups if missing
      if (!books || books.length === 0) {
        const { fetchBooks } = await import("../../store/slices/booksSlice");
        promises.push(dispatch(fetchBooks({ page: 1, limit: 100 })));
      }
      if (!members || members.length === 0) {
        const { fetchMembers } = await import("../../store/slices/membersSlice");
        promises.push(dispatch(fetchMembers({ page: 1, limit: 100 })));
      }

      if (promises.length > 0) {
        await Promise.all(promises);
      }
    };

    loadDashboardData();
  }, [dispatch, hasFetched]);

  useEffect(() => {
    // Real-time updates for dashboard
    const handleBooksUpdate = () => {
      // Prioritize the stats and the specific list being viewed
      dispatch(fetchStatCards());
      dispatch(fetchPendingRequests());
      
      // Secondary updates
      setTimeout(() => {
        dispatch(fetchRecentBooks());
        dispatch(fetchOverdueBooks());
      }, 100);
    };

    socketService.on('BOOKS_UPDATED', handleBooksUpdate);
    socketService.on('REQUESTS_UPDATED', handleBooksUpdate);
    socketService.on('REQUEST_CREATED', handleBooksUpdate);
    socketService.on('newNotification', (notification: any) => {
      handleBooksUpdate();
    });

    return () => {
      socketService.off('BOOKS_UPDATED');
      socketService.off('REQUESTS_UPDATED');
      socketService.off('REQUEST_CREATED');
      socketService.off('newNotification');
    };
  }, [dispatch]);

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
            <Plus className="h-4 w-4" />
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
