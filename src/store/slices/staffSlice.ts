import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {
  fetchStaff,
  fetchStaffById,
  addStaff,
  editStaff,
  removeStaff,
  fetchStaffStats,
} from '../../features/Staff/thunks';

interface StaffState {
  staff: any[];
  selectedStaff: any | null;
  stats: {
    totalStaff: number;
    activeStaff: number;
    inactiveStaff: number;
  } | null;
  isLoading: boolean;
  error: string | null;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const initialState: StaffState = {
  staff: [],
  selectedStaff: null,
  stats: null,
  isLoading: false,
  error: null,
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 0,
};

const staffSlice = createSlice({
  name: 'staff',
  initialState,
  reducers: {
    clearSelectedStaff: (state) => {
      state.selectedStaff = null;
    },
    clearError: (state) => {
      state.error = null;
    },
    setPagination: (state, action) => {
      state.page = action.payload.page;
      state.limit = action.payload.limit;
    }
  },
  extraReducers: (builder) => {
    // Fetch Staff
    builder.addCase(fetchStaff.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(fetchStaff.fulfilled, (state, action: PayloadAction<any>) => {
      state.isLoading = false;
      state.staff = action.payload.data || [];
      state.total = action.payload.total || 0;
      state.page = action.payload.page || 1;
      state.limit = action.payload.limit || 10;
      state.totalPages = action.payload.totalPages || 0;
    });
    builder.addCase(fetchStaff.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    // Fetch Staff By Id
    builder.addCase(fetchStaffById.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(fetchStaffById.fulfilled, (state, action: PayloadAction<any>) => {
      state.isLoading = false;
      state.selectedStaff = action.payload;
    });
    builder.addCase(fetchStaffById.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    // Add Staff
    builder.addCase(addStaff.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(addStaff.fulfilled, (state, action: PayloadAction<any>) => {
      state.isLoading = false;
      state.staff.unshift(action.payload);
    });
    builder.addCase(addStaff.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    // Edit Staff
    builder.addCase(editStaff.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(editStaff.fulfilled, (state, action: PayloadAction<any>) => {
      state.isLoading = false;
      const index = state.staff.findIndex((s) => s._id === action.payload?._id || s.id === action.payload?.id);
      if (index !== -1) {
        state.staff[index] = action.payload;
      }
    });
    builder.addCase(editStaff.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    // Remove Staff
    builder.addCase(removeStaff.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(removeStaff.fulfilled, (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.staff = state.staff.filter((s) => s._id !== action.payload && s.id !== action.payload);
    });
    builder.addCase(removeStaff.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    // Fetch Staff Stats
    builder.addCase(fetchStaffStats.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(fetchStaffStats.fulfilled, (state, action: PayloadAction<any>) => {
      state.isLoading = false;
      state.stats = action.payload;
    });
    builder.addCase(fetchStaffStats.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });
  },
});

export {
  fetchStaff,
  fetchStaffById,
  addStaff,
  editStaff,
  removeStaff,
  fetchStaffStats,
} from '../../features/Staff/thunks';

export const { clearSelectedStaff, clearError, setPagination } = staffSlice.actions;
export default staffSlice.reducer;
