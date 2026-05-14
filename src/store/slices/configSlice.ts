import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import Client from '../../api';

interface LibraryConfig {
  maxRackCapacity: number;
  maxShelfCapacity: number;
  overdueFinePerDay: number;
  damagedFinePercent: number;
  lostFinePercent: number;
}

interface ConfigState {
  config: LibraryConfig | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: ConfigState = {
  config: null,
  isLoading: false,
  error: null,
};

export const fetchLibraryConfig = createAsyncThunk(
  'config/fetchLibraryConfig',
  async (_, { rejectWithValue }) => {
    try {
      const response = await new Client().admin.books.getConfig();
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch config');
    }
  }
);

export const updateLibraryConfig = createAsyncThunk(
  'config/updateLibraryConfig',
  async (config: Partial<LibraryConfig>, { rejectWithValue }) => {
    try {
      const response = await new Client().admin.books.updateConfig(config);
      return response.data; // response is { message, data }, so response.data is the config
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update config');
    }
  }
);

const configSlice = createSlice({
  name: 'config',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLibraryConfig.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchLibraryConfig.fulfilled, (state, action) => {
        state.isLoading = false;
        state.config = action.payload;
      })
      .addCase(fetchLibraryConfig.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(updateLibraryConfig.fulfilled, (state, action) => {
        state.config = action.payload;
      });
  },
});

export default configSlice.reducer;
