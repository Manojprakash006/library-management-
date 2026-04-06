import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  getAllReports,
  getDailyIssueReturn,
  getOverdueReport,
  getRackInventory,
  getMemberActivity,
} from '../services';

export const fetchAllReports = createAsyncThunk(
  'reports/fetchAllReports',
  async (_, { rejectWithValue }) => {
    try {
      const data = await getAllReports();
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch reports');
    }
  }
);

export const fetchDailyIssueReturn = createAsyncThunk(
  'reports/fetchDailyIssueReturn',
  async (_, { rejectWithValue }) => {
    try {
      const data = await getDailyIssueReturn();
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch daily issue/return report');
    }
  }
);

export const fetchOverdueReport = createAsyncThunk(
  'reports/fetchOverdueReport',
  async (_, { rejectWithValue }) => {
    try {
      const data = await getOverdueReport();
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch overdue report');
    }
  }
);

export const fetchRackInventory = createAsyncThunk(
  'reports/fetchRackInventory',
  async (_, { rejectWithValue }) => {
    try {
      const data = await getRackInventory();
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch rack inventory');
    }
  }
);

export const fetchMemberActivity = createAsyncThunk(
  'reports/fetchMemberActivity',
  async (_, { rejectWithValue }) => {
    try {
      const data = await getMemberActivity();
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch member activity');
    }
  }
);
