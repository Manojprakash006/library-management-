import { createSlice } from '@reduxjs/toolkit';
import {
  fetchAllReports,
  fetchDailyIssueReturn,
  fetchOverdueReport,
  fetchRackInventory,
  fetchMemberActivity,
  fetchStaffPerformanceReport,
  fetchBooksPerformanceReport,
  fetchMembersPerformanceReport,
  fetchPaymentsReport,
  fetchRequestsReport,
  fetchReviewsReport,
  fetchReportsOverview,
} from '../../features/Reports/thunks';

interface DailyIssueReturn {
  date?: string;
  booksIssued?: number;
  booksReturned?: number;
  issuedBooksList?: any[];
  returnedBooksList?: any[];
}

interface OverdueReport {
  totalOverdue?: number;
  booksOverdue?: number;
  overdueStatus?: number;
  overdueBooks?: any[];
}

interface RackInventory {
  rackNumber?: string;
  location?: string;
  totalBooks?: number;
  available?: number;
  issued?: number;
  capacity?: number;
}

interface MemberActivity {
  activeMembers?: number;
  inactiveMembers?: number;
  topMembers?: any[];
}

interface ReportsState {
  dailyIssueReturn: DailyIssueReturn | null;
  overdueReport: OverdueReport | null;
  rackInventory: RackInventory[];
  memberActivity: MemberActivity | null;
  staffPerformance: any[] | null;
  booksPerformance: any[] | null;
  membersPerformance: any[] | null;
  paymentsReport: any[] | null;
  requestsReport: any[] | null;
  reviewsReport: any[] | null;
  overviewReport: any | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: ReportsState = {
  dailyIssueReturn: null,
  overdueReport: null,
  rackInventory: [],
  memberActivity: null,
  staffPerformance: null,
  booksPerformance: null,
  membersPerformance: null,
  paymentsReport: null,
  requestsReport: null,
  reviewsReport: null,
  overviewReport: null,
  isLoading: false,
  error: null,
};

const reportsSlice = createSlice({
  name: 'reports',
  initialState,
  reducers: {
    clearReportsError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch All Reports
      .addCase(fetchAllReports.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchAllReports.fulfilled, (state, action) => {
        state.isLoading = false;
        const data = action.payload || {};
        state.dailyIssueReturn = data.dailyIssueReturn || data;
        state.overdueReport = data.overdueReport || data;
        state.rackInventory = data.rackInventory || data.racks || [];
        state.memberActivity = data.memberActivity || data;
      })
      .addCase(fetchAllReports.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch Daily Issue/Return
      .addCase(fetchDailyIssueReturn.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchDailyIssueReturn.fulfilled, (state, action) => {
        state.isLoading = false;
        state.dailyIssueReturn = action.payload;
      })
      .addCase(fetchDailyIssueReturn.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch Overdue Report
      .addCase(fetchOverdueReport.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchOverdueReport.fulfilled, (state, action) => {
        state.isLoading = false;
        state.overdueReport = action.payload;
      })
      .addCase(fetchOverdueReport.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch Rack Inventory
      .addCase(fetchRackInventory.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchRackInventory.fulfilled, (state, action) => {
        state.isLoading = false;
        state.rackInventory = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchRackInventory.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch Member Activity
      .addCase(fetchMemberActivity.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMemberActivity.fulfilled, (state, action) => {
        state.isLoading = false;
        state.memberActivity = action.payload;
      })
      .addCase(fetchMemberActivity.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch Staff Performance
      .addCase(fetchStaffPerformanceReport.pending, (state) => { state.isLoading = true; state.error = null; })
      .addCase(fetchStaffPerformanceReport.fulfilled, (state, action) => { state.isLoading = false; state.staffPerformance = action.payload; })
      .addCase(fetchStaffPerformanceReport.rejected, (state, action) => { state.isLoading = false; state.error = action.payload as string; })
      // Fetch Books Performance
      .addCase(fetchBooksPerformanceReport.pending, (state) => { state.isLoading = true; state.error = null; })
      .addCase(fetchBooksPerformanceReport.fulfilled, (state, action) => { state.isLoading = false; state.booksPerformance = action.payload; })
      .addCase(fetchBooksPerformanceReport.rejected, (state, action) => { state.isLoading = false; state.error = action.payload as string; })
      // Fetch Members Performance
      .addCase(fetchMembersPerformanceReport.pending, (state) => { state.isLoading = true; state.error = null; })
      .addCase(fetchMembersPerformanceReport.fulfilled, (state, action) => { state.isLoading = false; state.membersPerformance = action.payload; })
      .addCase(fetchMembersPerformanceReport.rejected, (state, action) => { state.isLoading = false; state.error = action.payload as string; })
      // Fetch Payments Report
      .addCase(fetchPaymentsReport.pending, (state) => { state.isLoading = true; state.error = null; })
      .addCase(fetchPaymentsReport.fulfilled, (state, action) => { state.isLoading = false; state.paymentsReport = action.payload; })
      .addCase(fetchPaymentsReport.rejected, (state, action) => { state.isLoading = false; state.error = action.payload as string; })
      // Fetch Requests Report
      .addCase(fetchRequestsReport.pending, (state) => { state.isLoading = true; state.error = null; })
      .addCase(fetchRequestsReport.fulfilled, (state, action) => { state.isLoading = false; state.requestsReport = action.payload; })
      .addCase(fetchRequestsReport.rejected, (state, action) => { state.isLoading = false; state.error = action.payload as string; })
      // Fetch Reviews Report
      .addCase(fetchReviewsReport.pending, (state) => { state.isLoading = true; state.error = null; })
      .addCase(fetchReviewsReport.fulfilled, (state, action) => { state.isLoading = false; state.reviewsReport = action.payload; })
      .addCase(fetchReviewsReport.rejected, (state, action) => { state.isLoading = false; state.error = action.payload as string; })
      // Fetch Reports Overview
      .addCase(fetchReportsOverview.pending, (state) => { state.isLoading = true; state.error = null; })
      .addCase(fetchReportsOverview.fulfilled, (state, action) => { state.isLoading = false; state.overviewReport = action.payload; })
      .addCase(fetchReportsOverview.rejected, (state, action) => { state.isLoading = false; state.error = action.payload as string; });
  },
});

export {
  fetchAllReports,
  fetchDailyIssueReturn,
  fetchOverdueReport,
  fetchRackInventory,
  fetchMemberActivity,
  fetchStaffPerformanceReport,
  fetchBooksPerformanceReport,
  fetchMembersPerformanceReport,
  fetchPaymentsReport,
  fetchRequestsReport,
  fetchReviewsReport,
  fetchReportsOverview,
} from '../../features/Reports/thunks';

export const { clearReportsError } = reportsSlice.actions;
export default reportsSlice.reducer;
