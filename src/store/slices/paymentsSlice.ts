import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Fine } from "../../features/Payments/services";
import { fetchMemberFines, fetchAllSystemFines, createManualFine, payMemberFine } from "../../features/Payments/thunks";

interface PaymentsState {
  fines: Fine[];
  isLoading: boolean;
  error: string | null;
  successMessage: string | null;
}

const initialState: PaymentsState = {
  fines: [],
  isLoading: false,
  error: null,
  successMessage: null,
};

const paymentsSlice = createSlice({
  name: "payments",
  initialState,
  reducers: {
    clearPaymentsError: (state) => {
      state.error = null;
    },
    clearSuccessMessage: (state) => {
      state.successMessage = null;
    },
    clearFines: (state) => {
      state.fines = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch All System Fines
      .addCase(fetchAllSystemFines.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(fetchAllSystemFines.fulfilled, (state, action: PayloadAction<Fine[]>) => {
        state.isLoading = false;
        state.fines = action.payload;
      })
      .addCase(fetchAllSystemFines.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch Member Fines
      .addCase(fetchMemberFines.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(fetchMemberFines.fulfilled, (state, action: PayloadAction<Fine[]>) => {
        state.isLoading = false;
        state.fines = action.payload;
      })
      .addCase(fetchMemberFines.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Create Manual Fine
      .addCase(createManualFine.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createManualFine.fulfilled, (state, action: PayloadAction<Fine>) => {
        state.isLoading = false;
        state.fines.push(action.payload);
        state.successMessage = "Fine created successfully";
      })
      .addCase(createManualFine.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Pay Member Fine
      .addCase(payMemberFine.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(payMemberFine.fulfilled, (state, action) => {
        state.isLoading = false;
        state.successMessage = "Payment processed successfully";
        const fineId = action.payload.fineId;
        const fine = state.fines.find((f: Fine) => f._id === fineId || f.id === fineId);
        if (fine) {
          fine.status = "paid";
        }
      })
      .addCase(payMemberFine.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearPaymentsError, clearSuccessMessage, clearFines } = paymentsSlice.actions;
export { fetchMemberFines, fetchAllSystemFines, createManualFine, payMemberFine };
export default paymentsSlice.reducer;
