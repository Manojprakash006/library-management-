import { createAsyncThunk } from "@reduxjs/toolkit";
import { fetchLogsService } from "../services";

export const fetchActivityLogs = createAsyncThunk(
  "activityLogs/fetchLogs",
  async (params: any | undefined, { rejectWithValue }) => {
    try {
      const response = await fetchLogsService(params);
      if (response.success === false && response.message) {
        return rejectWithValue(response.message);
      }
      return response.data !== undefined ? response.data : response;
    } catch (error: any) {
      if (error.response?.data?.message) {
        return rejectWithValue(error.response.data.message);
      }
      return rejectWithValue(error.message || "Failed to fetch activity logs");
    }
  }
);
