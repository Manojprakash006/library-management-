import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  getAllStaff,
  getStaffById,
  createStaff,
  updateStaff,
  deleteStaff,
  getStaffStats,
} from '../services';

export const fetchStaff = createAsyncThunk(
  'staff/fetchStaff',
  async (params: any = {}, { rejectWithValue }) => {
    try {
      const data = await getAllStaff(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch staff');
    }
  }
);

export const fetchStaffById = createAsyncThunk(
  'staff/fetchStaffById',
  async (id: string, { rejectWithValue }) => {
    try {
      const data = await getStaffById(id);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch staff');
    }
  }
);

export const addStaff = createAsyncThunk(
  'staff/addStaff',
  async (staffData: any, { rejectWithValue }) => {
    try {
      const data = await createStaff(staffData);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create staff');
    }
  }
);

export const editStaff = createAsyncThunk(
  'staff/editStaff',
  async ({ id, data }: { id: string; data: any }, { rejectWithValue }) => {
    try {
      const response = await updateStaff(id, data);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update staff');
    }
  }
);

export const removeStaff = createAsyncThunk(
  'staff/removeStaff',
  async (id: string, { rejectWithValue }) => {
    try {
      await deleteStaff(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete staff');
    }
  }
);

export const fetchStaffStats = createAsyncThunk(
  'staff/fetchStaffStats',
  async (_, { rejectWithValue }) => {
    try {
      const data = await getStaffStats();
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch staff stats');
    }
  }
);
