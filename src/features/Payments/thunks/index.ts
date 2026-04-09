import { createAsyncThunk } from "@reduxjs/toolkit";
import { getMemberFines, getAllSystemFines, createFine, payFine } from "../services";
import type { CreateFineData, PayFineData, Fine } from "../services";

export const fetchAllSystemFines = createAsyncThunk<
  Fine[],
  void,
  { rejectValue: string }
>("payments/fetchAllSystemFines", async (_, { rejectWithValue }) => {
  try {
    const result = await getAllSystemFines();
    return result;
  } catch (error: any) {
    console.error('Thunk: Error fetching all fines:', error);
    return rejectWithValue(error.response?.data?.message || "Failed to fetch all fines");
  }
});

export const fetchMemberFines = createAsyncThunk<
  Fine[],
  string,
  { rejectValue: string }
>("payments/fetchMemberFines", async (memberId, { rejectWithValue }) => {
  try {
    const result = await getMemberFines(memberId);
    return result;
  } catch (error: any) {
    console.error('Thunk: Error fetching fines:', error);
    return rejectWithValue(error.response?.data?.message || "Failed to fetch fines");
  }
});

export const createManualFine = createAsyncThunk<
  Fine,
  CreateFineData,
  { rejectValue: string }
>("payments/createManualFine", async (data, { rejectWithValue }) => {
  try {
    return await createFine(data);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || "Failed to create fine");
  }
});

export const payMemberFine = createAsyncThunk<
  { fineId: string },
  { fineId: string; data: PayFineData },
  { rejectValue: string }
>("payments/payMemberFine", async ({ fineId, data }, { rejectWithValue }) => {
  try {
    await payFine(fineId, data);
    return { fineId };
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || "Failed to process payment");
  }
});
