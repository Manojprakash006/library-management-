import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import Client from '../../api';

const api = new Client();

interface SystemSettings {
  shiftStartTime: string;
  shiftEndTime: string;
  gracePeriod: number;
  autoAbsentEnabled: boolean;
}

interface SystemSettingsState {
  settings: SystemSettings | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: SystemSettingsState = {
  settings: null,
  isLoading: false,
  error: null,
};

export const fetchSystemSettings = createAsyncThunk(
  'systemSettings/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.admin.systemConfig.get();
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch system settings');
    }
  }
);

export const updateSystemSettings = createAsyncThunk(
  'systemSettings/update',
  async (data: Partial<SystemSettings>, { rejectWithValue }) => {
    try {
      const response = await api.admin.systemConfig.update(data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update system settings');
    }
  }
);

const systemSettingsSlice = createSlice({
  name: 'systemSettings',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSystemSettings.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchSystemSettings.fulfilled, (state, action) => {
        state.isLoading = false;
        state.settings = action.payload;
      })
      .addCase(fetchSystemSettings.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(updateSystemSettings.fulfilled, (state, action) => {
        state.settings = action.payload;
      });
  },
});

export default systemSettingsSlice.reducer;
