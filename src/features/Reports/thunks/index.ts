import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  getAllReports,
  getDailyIssueReturn,
  getOverdueReport,
  getRackInventory,
  getMemberActivity,
  getStaffPerformanceReport,
  getBooksPerformanceReport,
  getMembersPerformanceReport,
  getPaymentsReport,
  getRequestsReport,
  getReviewsReport,
  getIssuesOverview,
  getBooksOverview,
  getMembersOverview,
  getPaymentsOverview,
} from '../services';

export const fetchAllReports = createAsyncThunk(
  'reports/fetchAllReports',
  async (params: any = {}, { rejectWithValue }) => {
    try {
      const data = await getAllReports(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch reports');
    }
  }
);

export const fetchDailyIssueReturn = createAsyncThunk(
  'reports/fetchDailyIssueReturn',
  async (params: any = {}, { rejectWithValue }) => {
    try {
      const data = await getDailyIssueReturn(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch daily issue/return report');
    }
  }
);

export const fetchOverdueReport = createAsyncThunk(
  'reports/fetchOverdueReport',
  async (params: any = {}, { rejectWithValue }) => {
    try {
      const data = await getOverdueReport(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch overdue report');
    }
  }
);

export const fetchRackInventory = createAsyncThunk(
  'reports/fetchRackInventory',
  async (params: any = {}, { rejectWithValue }) => {
    try {
      const data = await getRackInventory(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch rack inventory');
    }
  }
);

export const fetchMemberActivity = createAsyncThunk(
  'reports/fetchMemberActivity',
  async (params: any = {}, { rejectWithValue }) => {
    try {
      const data = await getMemberActivity(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch member activity');
    }
  }
);

export const fetchStaffPerformanceReport = createAsyncThunk(
  'reports/fetchStaffPerformanceReport',
  async (params: any = {}, { rejectWithValue }) => {
    try {
      const data = await getStaffPerformanceReport(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch staff performance report');
    }
  }
);

export const fetchBooksPerformanceReport = createAsyncThunk(
  'reports/fetchBooksPerformanceReport',
  async (params: any = {}, { rejectWithValue }) => {
    try {
      const data = await getBooksPerformanceReport(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch books performance report');
    }
  }
);

export const fetchMembersPerformanceReport = createAsyncThunk(
  'reports/fetchMembersPerformanceReport',
  async (params: any = {}, { rejectWithValue }) => {
    try {
      const data = await getMembersPerformanceReport(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch members performance report');
    }
  }
);

export const fetchPaymentsReport = createAsyncThunk(
  'reports/fetchPaymentsReport',
  async (params: any = {}, { rejectWithValue }) => {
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
  async (params: any = {}, { rejectWithValue }) => {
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
  async (params: any = {}, { rejectWithValue }) => {
    try {
      const data = await getReviewsReport(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch reviews report');
    }
  }
);

export const fetchReportsOverview = createAsyncThunk(
  'reports/fetchReportsOverview',
  async (params: { startDate: string; endDate: string }, { rejectWithValue }) => {
    try {
      const [issues, books, members, payments] = await Promise.all([
        getIssuesOverview(params),
        getBooksOverview(params),
        getMembersOverview(params),
        getPaymentsOverview(params)
      ]);
      return { issues, books, members, payments };
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch reports overview');
    }
  }
);

