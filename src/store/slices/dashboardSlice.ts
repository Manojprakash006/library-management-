import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import Client from '../../api';

const api = new Client();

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

export const fetchStatCards = createAsyncThunk(
  'dashboard/fetchStatCards',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.admin.dashboard.statCards();
      console.log('Stat cards API response:', response);
      console.log('Stat cards data:', response.data);
      return response.data.data as StatCardsData;
    } catch (error: any) {
      console.error('Stat cards API error:', error);
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch stat cards');
    }
  }
);

export const fetchRecentBooks = createAsyncThunk(
  'dashboard/fetchRecentBooks',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.admin.dashboard.recentBooks();
      console.log('Recent books FULL response:', response);
      console.log('response.data:', response.data);
      console.log('response.data.data:', response.data?.data);
      
      // Handle both possible response structures
      const books = response.data?.data || response.data || [];
      console.log('Extracted books:', books);
      return books as RecentBook[];
    } catch (error: any) {
      console.error('Recent books API error:', error);
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch recent books');
    }
  }
);

export const fetchOverdueBooks = createAsyncThunk(
  'dashboard/fetchOverdueBooks',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.admin.dashboard.overdueBooks();
      console.log('Overdue books FULL response:', response);
      
      // Handle both possible response structures
      const books = response.data?.data || response.data || [];
      console.log('Extracted overdue books:', books);
      return books as RecentBook[];
    } catch (error: any) {
      console.error('Overdue books API error:', error);
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch overdue books');
    }
  }
);

export const fetchPendingRequests = createAsyncThunk(
  'dashboard/fetchPendingRequests',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.admin.dashboard.pendingRequests();
      console.log('Pending requests FULL response:', response);
      
      // Handle both possible response structures
      const requests = response.data?.data || response.data || [];
      console.log('Extracted pending requests:', requests);
      return requests as any[];
    } catch (error: any) {
      console.error('Pending requests API error:', error);
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch pending requests');
    }
  }
);

export const approveBookRequest = createAsyncThunk(
  'dashboard/approveBookRequest',
  async (requestId: string, { rejectWithValue }) => {
    try {
      const response = await api.admin.bookRequests.approve(requestId);
      console.log('Approve request response:', response);
      return response;
    } catch (error: any) {
      console.error('Approve request error:', error);
      return rejectWithValue(error.response?.data?.message || 'Failed to approve request');
    }
  }
);

export const fetchBooks = createAsyncThunk(
  'dashboard/fetchBooks',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.admin.books.getAll();
      console.log('Books API response:', response);
      const books = response.data?.data || response.data || [];
      return books as any[];
    } catch (error: any) {
      console.error('Books API error:', error);
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch books');
    }
  }
);

export const fetchMembers = createAsyncThunk(
  'dashboard/fetchMembers',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.admin.members.getAll();
      console.log('Members API response:', response);
      const members = response.data?.data || response.data || [];
      return members as any[];
    } catch (error: any) {
      console.error('Members API error:', error);
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch members');
    }
  }
);

export const issueBook = createAsyncThunk(
  'dashboard/issueBook',
  async (data: { bookId: string; memberId: string; issueType: string; days?: number }, { rejectWithValue }) => {
    try {
      const response = await api.admin.issueBooks.create(data);
      console.log('Issue book response:', response);
      return response.data;
    } catch (error: any) {
      console.error('Issue book error:', error);
      return rejectWithValue(error.response?.data?.message || 'Failed to issue book');
    }
  }
);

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
        state.recentBooks = action.payload;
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
        state.overdueBooks = action.payload;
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
        state.pendingRequests = action.payload;
      })
      .addCase(fetchPendingRequests.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(approveBookRequest.pending, (state) => {
        state.isLoading = true;
        state.error = null;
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
        state.books = action.payload;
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
        state.members = action.payload;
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
      });
  },
});

export const { clearDashboardError } = dashboardSlice.actions;
export default dashboardSlice.reducer;
