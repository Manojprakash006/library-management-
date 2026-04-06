import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  getAllRacks,
  getRackByNumber,
} from '../services';

export const fetchRacks = createAsyncThunk(
  'racks/fetchRacks',
  async (_, { rejectWithValue }) => {
    try {
      const data = await getAllRacks();
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch racks');
    }
  }
);

export const fetchRackByNumber = createAsyncThunk(
  'racks/fetchRackByNumber',
  async (rackNumber: string, { rejectWithValue }) => {
    try {
      const data = await getRackByNumber(rackNumber);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch rack');
    }
  }
);
