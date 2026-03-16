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
}

const initialState: StaffState = {
  staff: [],
  selectedStaff: null,
  stats: null,
  isLoading: false,
  error: null,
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
  },
  extraReducers: (builder) => {
    // Fetch Staff
    builder.addCase(fetchStaff.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(fetchStaff.fulfilled, (state, action: PayloadAction<any[]>) => {
      state.isLoading = false;
      state.staff = action.payload;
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

export const { clearSelectedStaff, clearError } = staffSlice.actions;
export default staffSlice.reducer;
