import { createSlice } from '@reduxjs/toolkit';
import {
  fetchAllIssues,
  fetchIssueById,
  fetchRecentIssues,
  fetchOverdueIssues,
  fetchOverdueCount,
  fetchIssuesCount,
  createNewIssue,
  updateExistingIssue,
  returnBookIssue,
  deleteExistingIssue,
} from '../../features/IssuedBooks/thunks';

interface IssueBook {
  _id: string;
  book?: {
    _id: string;
    title: string;
    author?: string;
    isbn?: string;
  };
  member?: {
    _id: string;
    name: string;
    email?: string;
  };
  bookId?: string;
  memberId?: string;
  issueType: string;
  numberOfDays?: number;
  issueDate: string;
  dueDate?: string;
  returnDate?: string;
  status: string;
  daysOverdue?: number;
  fine?: number;
  createdAt?: string;
  updatedAt?: string;
}

interface IssuedBooksState {
  issues: IssueBook[];
  recentIssues: IssueBook[];
  overdueIssues: IssueBook[];
  selectedIssue: IssueBook | null;
  overdueCount: number;
  issuesCount: number;
  isLoading: boolean;
  error: string | null;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const initialState: IssuedBooksState = {
  issues: [],
  recentIssues: [],
  overdueIssues: [],
  selectedIssue: null,
  overdueCount: 0,
  issuesCount: 0,
  isLoading: false,
  error: null,
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 0,
};

const issuedBooksSlice = createSlice({
  name: 'issuedBooks',
  initialState,
  reducers: {
    clearIssuedBooksError: (state) => {
      state.error = null;
    },
    clearSelectedIssue: (state) => {
      state.selectedIssue = null;
    },
    setPagination: (state, action) => {
      state.page = action.payload.page;
      state.limit = action.payload.limit;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllIssues.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchAllIssues.fulfilled, (state, action) => {
        state.isLoading = false;
        state.issues = action.payload.data || [];
        state.total = action.payload.total || 0;
        state.page = action.payload.page || 1;
        state.limit = action.payload.limit || 10;
        state.totalPages = action.payload.totalPages || 0;
      })
      .addCase(fetchAllIssues.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchIssueById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchIssueById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedIssue = action.payload;
      })
      .addCase(fetchIssueById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchRecentIssues.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchRecentIssues.fulfilled, (state, action) => {
        state.isLoading = false;
        state.recentIssues = action.payload;
      })
      .addCase(fetchRecentIssues.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchOverdueIssues.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchOverdueIssues.fulfilled, (state, action) => {
        state.isLoading = false;
        state.overdueIssues = action.payload.data || [];
      })
      .addCase(fetchOverdueIssues.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchOverdueCount.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchOverdueCount.fulfilled, (state, action) => {
        state.isLoading = false;
        state.overdueCount = action.payload?.count || action.payload || 0;
      })
      .addCase(fetchOverdueCount.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchIssuesCount.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchIssuesCount.fulfilled, (state, action) => {
        state.isLoading = false;
        state.issuesCount = action.payload?.count || action.payload || 0;
      })
      .addCase(fetchIssuesCount.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(createNewIssue.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createNewIssue.fulfilled, (state, action) => {
        state.isLoading = false;
        state.issues.unshift(action.payload);
      })
      .addCase(createNewIssue.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(updateExistingIssue.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateExistingIssue.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.issues.findIndex((issue) => issue._id === action.payload._id);
        if (index !== -1) {
          state.issues[index] = action.payload;
        }
      })
      .addCase(updateExistingIssue.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(returnBookIssue.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(returnBookIssue.fulfilled, (state, action) => {
        state.isLoading = false;
        // Filter out the returned issue from the current list so it disappears immediately
        // Especially useful when viewing "Active" issues
        state.issues = state.issues.filter((issue) => issue._id !== (action.payload._id || action.payload.data?._id));
        
        // Also update the total count
        state.total = Math.max(0, state.total - 1);
      })
      .addCase(returnBookIssue.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(deleteExistingIssue.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteExistingIssue.fulfilled, (state, action) => {
        state.isLoading = false;
        state.issues = state.issues.filter((issue) => issue._id !== action.meta.arg);
      })
      .addCase(deleteExistingIssue.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export {
  fetchAllIssues,
  fetchIssueById,
  fetchRecentIssues,
  fetchOverdueIssues,
  fetchOverdueCount,
  fetchIssuesCount,
  createNewIssue,
  updateExistingIssue,
  returnBookIssue,
  deleteExistingIssue,
} from '../../features/IssuedBooks/thunks';

export const { clearIssuedBooksError, clearSelectedIssue, setPagination } = issuedBooksSlice.actions;
export default issuedBooksSlice.reducer;
