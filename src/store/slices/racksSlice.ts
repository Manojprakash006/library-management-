import { createSlice } from '@reduxjs/toolkit';
import {
  fetchRacks,
  fetchRackByNumber,
} from '../../features/Racks/thunks';

interface ShelfInfo {
  shelfNumber: string;
  totalBooks: number;
  totalQuantity: number;
  capacity: number;
}

interface Rack {
  _id: string;
  rackNumber: string;
  location?: string;
  totalBooks: number;
  totalQuantity: number;
  damagedQuantity: number;
  capacity: number;
  shelves?: Record<string, ShelfInfo>;
  available?: number;
  issued?: number;
  recentBooks?: string[];
  createdAt?: string;
  updatedAt?: string;
}

interface RacksState {
  racks: Rack[];
  selectedRack: Rack | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: RacksState = {
  racks: [],
  selectedRack: null,
  isLoading: false,
  error: null,
};

const racksSlice = createSlice({
  name: 'racks',
  initialState,
  reducers: {
    clearRacksError: (state) => {
      state.error = null;
    },
    clearSelectedRack: (state) => {
      state.selectedRack = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Racks
      .addCase(fetchRacks.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchRacks.fulfilled, (state, action) => {
        state.isLoading = false;
        state.racks = action.payload.data || action.payload || [];
      })
      .addCase(fetchRacks.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch Rack by Number
      .addCase(fetchRackByNumber.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchRackByNumber.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedRack = action.payload.data || action.payload;
      })
      .addCase(fetchRackByNumber.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export {
  fetchRacks,
  fetchRackByNumber,
} from '../../features/Racks/thunks';

export const { clearRacksError, clearSelectedRack } = racksSlice.actions;
export default racksSlice.reducer;
