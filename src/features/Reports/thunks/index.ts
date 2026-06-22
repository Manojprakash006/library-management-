import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  getAllReports,
  getDailyIssueReturn,
  getOverdueReport,
  getRackInventory,
  getMemberActivity,
<<<<<<< HEAD
  getOverviewReport,
  getStaffReport,
  getBooksReport,
  getMembersReport,
  getPaymentsReport,
  getRequestsReport,
  getReviewsReport,
=======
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
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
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

<<<<<<< HEAD
export const fetchOverviewReport = createAsyncThunk(
  'reports/fetchOverviewReport',
  async (params: any, { rejectWithValue }) => {
    try {
      const data = await getOverviewReport(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch overview report');
=======
export const fetchStaffPerformanceReport = createAsyncThunk(
  'reports/fetchStaffPerformanceReport',
  async (params: any = {}, { rejectWithValue }) => {
    try {
      const data = await getStaffPerformanceReport(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch staff performance report');
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
    }
  }
);

<<<<<<< HEAD
export const fetchStaffReport = createAsyncThunk(
  'reports/fetchStaffReport',
  async (params: any, { rejectWithValue }) => {
    try {
      const data = await getStaffReport(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch staff report');
=======
export const fetchBooksPerformanceReport = createAsyncThunk(
  'reports/fetchBooksPerformanceReport',
  async (params: any = {}, { rejectWithValue }) => {
    try {
      const data = await getBooksPerformanceReport(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch books performance report');
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
    }
  }
);

<<<<<<< HEAD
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
=======
export const fetchMembersPerformanceReport = createAsyncThunk(
  'reports/fetchMembersPerformanceReport',
  async (params: any = {}, { rejectWithValue }) => {
    try {
      const data = await getMembersPerformanceReport(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch members performance report');
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
    }
  }
);

export const fetchPaymentsReport = createAsyncThunk(
  'reports/fetchPaymentsReport',
<<<<<<< HEAD
  async (params: any, { rejectWithValue }) => {
=======
  async (params: any = {}, { rejectWithValue }) => {
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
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
<<<<<<< HEAD
  async (params: any, { rejectWithValue }) => {
=======
  async (params: any = {}, { rejectWithValue }) => {
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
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
<<<<<<< HEAD
  async (params: any, { rejectWithValue }) => {
=======
  async (params: any = {}, { rejectWithValue }) => {
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
    try {
      const data = await getReviewsReport(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch reviews report');
    }
  }
);
<<<<<<< HEAD
=======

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

>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
