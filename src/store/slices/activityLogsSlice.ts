import { createSlice } from '@reduxjs/toolkit';
import { fetchActivityLogs } from '../../features/ActivityLogs/thunks';

interface ActivityLog {
  id?: string;
  _id?: string;
  action: string;
  details?: string;
  entityType?: string;
  entityId?: string;
  adminId?: any;
  createdAt: string;
  [key: string]: any;
}

interface ActivityLogsState {
  logs: ActivityLog[];
  isLoading: boolean;
  error: string | null;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const initialState: ActivityLogsState = {
  logs: [],
  isLoading: false,
  error: null,
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 0,
};

const activityLogsSlice = createSlice({
  name: 'activityLogs',
  initialState,
  reducers: {
    clearActivityLogsError: (state) => {
      state.error = null;
    },
    setPagination: (state, action) => {
      state.page = action.payload.page;
      state.limit = action.payload.limit;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchActivityLogs.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchActivityLogs.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload && action.payload.data) {
          state.logs = action.payload.data;
          state.total = action.payload.total || 0;
          state.page = action.payload.page || 1;
          state.limit = action.payload.limit || 10;
          state.totalPages = action.payload.totalPages || 0;
        } else {
          state.logs = Array.isArray(action.payload) ? action.payload : [];
        }
      })
      .addCase(fetchActivityLogs.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearActivityLogsError, setPagination } = activityLogsSlice.actions;
export default activityLogsSlice.reducer;
