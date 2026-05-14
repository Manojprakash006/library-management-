import { createSlice } from '@reduxjs/toolkit';
import {
  fetchStatCards,
  fetchRecentBooks,
  fetchOverdueBooks,
  fetchPendingRequests,
  fetchBooks,
  fetchMembers,
  issueBook,
  approveBookRequest,
  rejectBookRequest,
} from '../../features/Dashboard/thunks';

interface RecentBook {
  _id: string;
  book: {
    _id: string;
    bookId?: string;
    title: string;
    author: string;
    isbn: string;
    category: string;
  };
  member: {
    _id: string;
    memberId?: string;
    name: string;
    email: string;
  };
  issueType: string;
  numberOfDays: number;
  issueDate: string;
  dueDate: string;
  status: string;
  daysOverdue: number;
  fine: number;
  finePerDay: number;
  createdAt: string;
  updatedAt: string;
}

interface StatCardsData {
  totalBooks: number;
  availableBooks: number;
  issuedBooks: number;
  damagedBooks: number;
  lostBooks: number;
  overdueBooks: number;
  totalMembers: number;
  newArrivals: number;
  pendingRequests: number;
  todayIssues: number;
}

interface DashboardState {
  statCards: StatCardsData | null;
  recentBooks: RecentBook[] | null;
  overdueBooks: RecentBook[] | null;
  pendingRequests: any[] | null;
  books: any[] | null;
  members: any[] | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: DashboardState = {
  statCards: null,
  recentBooks: null,
  overdueBooks: null,
  pendingRequests: null,
  books: null,
  members: null,
  isLoading: false,
  error: null,
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    clearDashboardError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStatCards.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchStatCards.fulfilled, (state, action) => {
        state.isLoading = false;
        state.statCards = action.payload;
      })
      .addCase(fetchStatCards.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchRecentBooks.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchRecentBooks.fulfilled, (state, action) => {
        state.isLoading = false;
        state.recentBooks = action.payload.data || action.payload;
      })
      .addCase(fetchRecentBooks.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchOverdueBooks.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchOverdueBooks.fulfilled, (state, action) => {
        state.isLoading = false;
        state.overdueBooks = action.payload.data || action.payload;
      })
      .addCase(fetchOverdueBooks.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchPendingRequests.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchPendingRequests.fulfilled, (state, action) => {
        state.isLoading = false;
        state.pendingRequests = action.payload.data || action.payload;
      })
      .addCase(fetchPendingRequests.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(approveBookRequest.pending, (state, action) => {
        state.isLoading = true;
        state.error = null;
        // Optimistic update
        if (state.pendingRequests) {
          const id = action.meta.arg;
          state.pendingRequests = state.pendingRequests.filter(r => r._id !== id);
          if (state.statCards) {
            state.statCards.pendingRequests = Math.max(0, state.statCards.pendingRequests - 1);
          }
        }
      })
      .addCase(approveBookRequest.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(approveBookRequest.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchBooks.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.isLoading = false;
        state.books = action.payload.data || action.payload;
      })
      .addCase(fetchBooks.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchMembers.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMembers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.members = action.payload.data || action.payload;
      })
      .addCase(fetchMembers.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(issueBook.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(issueBook.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(issueBook.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(rejectBookRequest.pending, (state, action) => {
        state.isLoading = true;
        state.error = null;
        // Optimistic update
        if (state.pendingRequests) {
          const id = action.meta.arg;
          state.pendingRequests = state.pendingRequests.filter(r => r._id !== id);
          if (state.statCards) {
            state.statCards.pendingRequests = Math.max(0, state.statCards.pendingRequests - 1);
          }
        }
      })
      .addCase(rejectBookRequest.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(rejectBookRequest.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export {
  fetchStatCards,
  fetchRecentBooks,
  fetchOverdueBooks,
  fetchPendingRequests,
  fetchBooks,
  fetchMembers,
  issueBook,
  approveBookRequest,
  rejectBookRequest,
} from '../../features/Dashboard/thunks';

export const { clearDashboardError } = dashboardSlice.actions;
export default dashboardSlice.reducer;
