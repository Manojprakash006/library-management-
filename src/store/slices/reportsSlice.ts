import { createSlice } from '@reduxjs/toolkit';
import {
  fetchAllReports,
  fetchDailyIssueReturn,
  fetchOverdueReport,
  fetchRackInventory,
  fetchMemberActivity,
<<<<<<< HEAD
  fetchOverviewReport,
  fetchStaffReport,
  fetchBooksReport,
  fetchMembersReport,
  fetchPaymentsReport,
  fetchRequestsReport,
  fetchReviewsReport,
=======
  fetchStaffPerformanceReport,
  fetchBooksPerformanceReport,
  fetchMembersPerformanceReport,
  fetchPaymentsReport,
  fetchRequestsReport,
  fetchReviewsReport,
  fetchReportsOverview,
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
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
<<<<<<< HEAD
  overviewReport: any | null;
  staffReport: any | null;
  booksReport: any | null;
  membersReport: any | null;
  paymentsReport: any | null;
  requestsReport: any | null;
  reviewsReport: any | null;
=======
  staffPerformance: any[] | null;
  booksPerformance: any[] | null;
  membersPerformance: any[] | null;
  paymentsReport: any[] | null;
  requestsReport: any[] | null;
  reviewsReport: any[] | null;
  overviewReport: any | null;
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
  isLoading: boolean;
  error: string | null;
}

const initialState: ReportsState = {
  dailyIssueReturn: null,
  overdueReport: null,
  rackInventory: [],
  memberActivity: null,
<<<<<<< HEAD
  overviewReport: null,
  staffReport: null,
  booksReport: null,
  membersReport: null,
  paymentsReport: null,
  requestsReport: null,
  reviewsReport: null,
=======
  staffPerformance: null,
  booksPerformance: null,
  membersPerformance: null,
  paymentsReport: null,
  requestsReport: null,
  reviewsReport: null,
  overviewReport: null,
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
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
<<<<<<< HEAD
      // 1. Overview Report
      .addCase(fetchOverviewReport.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchOverviewReport.fulfilled, (state, action) => {
        state.isLoading = false;
        state.overviewReport = action.payload;
      })
      .addCase(fetchOverviewReport.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // 2. Staff Report
      .addCase(fetchStaffReport.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchStaffReport.fulfilled, (state, action) => {
        state.isLoading = false;
        state.staffReport = action.payload;
      })
      .addCase(fetchStaffReport.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // 3. Book Report
      .addCase(fetchBooksReport.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBooksReport.fulfilled, (state, action) => {
        state.isLoading = false;
        state.booksReport = action.payload;
      })
      .addCase(fetchBooksReport.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // 4. Member Report
      .addCase(fetchMembersReport.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMembersReport.fulfilled, (state, action) => {
        state.isLoading = false;
        state.membersReport = action.payload;
      })
      .addCase(fetchMembersReport.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // 5. Payments Report
      .addCase(fetchPaymentsReport.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchPaymentsReport.fulfilled, (state, action) => {
        state.isLoading = false;
        state.paymentsReport = action.payload;
      })
      .addCase(fetchPaymentsReport.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // 6. Requests Report
      .addCase(fetchRequestsReport.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchRequestsReport.fulfilled, (state, action) => {
        state.isLoading = false;
        state.requestsReport = action.payload;
      })
      .addCase(fetchRequestsReport.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // 7. Reviews Report
      .addCase(fetchReviewsReport.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchReviewsReport.fulfilled, (state, action) => {
        state.isLoading = false;
        state.reviewsReport = action.payload;
      })
      .addCase(fetchReviewsReport.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
=======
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
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
  },
});

export {
  fetchAllReports,
  fetchDailyIssueReturn,
  fetchOverdueReport,
  fetchRackInventory,
  fetchMemberActivity,
<<<<<<< HEAD
  fetchOverviewReport,
  fetchStaffReport,
  fetchBooksReport,
  fetchMembersReport,
  fetchPaymentsReport,
  fetchRequestsReport,
  fetchReviewsReport,
=======
  fetchStaffPerformanceReport,
  fetchBooksPerformanceReport,
  fetchMembersPerformanceReport,
  fetchPaymentsReport,
  fetchRequestsReport,
  fetchReviewsReport,
  fetchReportsOverview,
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
} from '../../features/Reports/thunks';

export const { clearReportsError } = reportsSlice.actions;
export default reportsSlice.reducer;
