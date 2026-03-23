import { createSlice } from '@reduxjs/toolkit';
import {
  fetchAllReports,
  fetchDailyIssueReturn,
  fetchOverdueReport,
  fetchRackInventory,
  fetchMemberActivity,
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
  isLoading: boolean;
  error: string | null;
}

const initialState: ReportsState = {
  dailyIssueReturn: null,
  overdueReport: null,
  rackInventory: [],
  memberActivity: null,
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
        // Handle combined report data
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
      });
  },
});

export {
  fetchAllReports,
  fetchDailyIssueReturn,
  fetchOverdueReport,
  fetchRackInventory,
  fetchMemberActivity,
} from '../../features/Reports/thunks';

export const { clearReportsError } = reportsSlice.actions;
export default reportsSlice.reducer;
