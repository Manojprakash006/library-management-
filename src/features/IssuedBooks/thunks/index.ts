import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  getAllIssues,
  getIssueById,
  getRecentIssues,
  getOverdueIssues,
  getOverdueCount,
  getIssuesCount,
  createIssue,
  updateIssue,
  returnIssue,
  deleteIssue,
} from '../services';

export const fetchAllIssues = createAsyncThunk(
  'issuedBooks/fetchAllIssues',
  async (params: any, { rejectWithValue }) => {
    try {
      const data = await getAllIssues(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch issues');
    }
  }
);

export const fetchIssueById = createAsyncThunk(
  'issuedBooks/fetchIssueById',
  async (id: string, { rejectWithValue }) => {
    try {
      const data = await getIssueById(id);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch issue');
    }
  }
);

export const fetchRecentIssues = createAsyncThunk(
  'issuedBooks/fetchRecentIssues',
  async (_, { rejectWithValue }) => {
    try {
      const data = await getRecentIssues();
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch recent issues');
    }
  }
);

export const fetchOverdueIssues = createAsyncThunk(
  'issuedBooks/fetchOverdueIssues',
  async (params: any, { rejectWithValue }) => {
    try {
      const data = await getOverdueIssues(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch overdue issues');
    }
  }
);

export const fetchOverdueCount = createAsyncThunk(
  'issuedBooks/fetchOverdueCount',
  async (_, { rejectWithValue }) => {
    try {
      const data = await getOverdueCount();
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch overdue count');
    }
  }
);

export const fetchIssuesCount = createAsyncThunk(
  'issuedBooks/fetchIssuesCount',
  async (_, { rejectWithValue }) => {
    try {
      const data = await getIssuesCount();
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch issues count');
    }
  }
);

export const createNewIssue = createAsyncThunk(
  'issuedBooks/createNewIssue',
  async (data: { bookId: string; memberId: string; issueType: string; numberOfDays?: number }, { rejectWithValue }) => {
    try {
      const response = await createIssue(data);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create issue');
    }
  }
);

export const updateExistingIssue = createAsyncThunk(
  'issuedBooks/updateExistingIssue',
  async ({ id, data }: { id: string; data: any }, { rejectWithValue }) => {
    try {
      const response = await updateIssue(id, data);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update issue');
    }
  }
);

export const returnBookIssue = createAsyncThunk(
  'issuedBooks/returnBookIssue',
  async ({ id, data }: { id: string; data?: any }, { rejectWithValue }) => {
    try {
      const response = await returnIssue(id, data);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to return issue');
    }
  }
);

export const deleteExistingIssue = createAsyncThunk(
  'issuedBooks/deleteExistingIssue',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await deleteIssue(id);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete issue');
    }
  }
);
