import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  getAllReports,
  getDailyIssueReturn,
  getOverdueReport,
  getRackInventory,
  getMemberActivity,
  getOverviewReport,
  getStaffReport,
  getBooksReport,
  getMembersReport,
  getPaymentsReport,
  getRequestsReport,
  getReviewsReport,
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

export const fetchOverviewReport = createAsyncThunk(
  'reports/fetchOverviewReport',
  async (params: any, { rejectWithValue }) => {
    try {
      const data = await getOverviewReport(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch overview report');
    }
  }
);

export const fetchStaffReport = createAsyncThunk(
  'reports/fetchStaffReport',
  async (params: any, { rejectWithValue }) => {
    try {
      const data = await getStaffReport(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch staff report');
    }
  }
);

export const fetchBooksReport = createAsyncThunk(
  'reports/fetchBooksReport',
  async (params: any, { rejectWithValue }) => {
    try {
      const data = await getBooksReport(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch books report');
    }
  }
);

export const fetchMembersReport = createAsyncThunk(
  'reports/fetchMembersReport',
  async (params: any, { rejectWithValue }) => {
    try {
      const data = await getMembersReport(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch members report');
    }
  }
);

export const fetchPaymentsReport = createAsyncThunk(
  'reports/fetchPaymentsReport',
  async (params: any, { rejectWithValue }) => {
    try {
      const data = await getPaymentsReport(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch payments report');
    }
  }
);

export const fetchRequestsReport = createAsyncThunk(
  'reports/fetchRequestsReport',
  async (params: any, { rejectWithValue }) => {
    try {
      const data = await getRequestsReport(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch requests report');
    }
  }
);

export const fetchReviewsReport = createAsyncThunk(
  'reports/fetchReviewsReport',
  async (params: any, { rejectWithValue }) => {
    try {
      const data = await getReviewsReport(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch reviews report');
    }
  }
);
