import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import Client from '../../api';

const api = new Client();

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
  isLoading: boolean;
  error: string | null;
}

const initialState: DashboardState = {
  statCards: null,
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
      });
  },
});

export const { clearDashboardError } = dashboardSlice.actions;
export default dashboardSlice.reducer;
