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
}

const initialState: ActivityLogsState = {
  logs: [],
  isLoading: false,
  error: null,
};

const activityLogsSlice = createSlice({
  name: 'activityLogs',
  initialState,
  reducers: {
    clearActivityLogsError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchActivityLogs.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchActivityLogs.fulfilled, (state, action) => {
        state.isLoading = false;
        state.logs = action.payload;
      })
      .addCase(fetchActivityLogs.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearActivityLogsError } = activityLogsSlice.actions;
export default activityLogsSlice.reducer;
