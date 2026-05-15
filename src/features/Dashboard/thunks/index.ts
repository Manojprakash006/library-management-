import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  getStatCards,
  getRecentBooks,
  getOverdueBooks,
  getPendingRequests,
  getBooks,
  getMembers,
  createIssueBook,
  approveRequest,
  rejectRequest,
} from '../services';

export const fetchStatCards = createAsyncThunk(
  'dashboard/fetchStatCards',
  async (_, { rejectWithValue }) => {
    try {
      const data = await getStatCards();
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch stat cards');
    }
  }
);

export const fetchRecentBooks = createAsyncThunk(
  'dashboard/fetchRecentBooks',
  async (_, { rejectWithValue }) => {
    try {
      const data = await getRecentBooks();
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch recent books');
    }
  }
);

export const fetchOverdueBooks = createAsyncThunk(
  'dashboard/fetchOverdueBooks',
  async (_, { rejectWithValue }) => {
    try {
      const data = await getOverdueBooks();
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch overdue books');
    }
  }
);

export const fetchPendingRequests = createAsyncThunk(
  'dashboard/fetchPendingRequests',
  async (_, { rejectWithValue }) => {
    try {
      const data = await getPendingRequests();
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch pending requests');
    }
  }
);

export const fetchBooks = createAsyncThunk(
  'dashboard/fetchBooks',
  async (params: any = {}, { rejectWithValue }) => {
    try {
      const data = await getBooks(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch books');
    }
  }
);

export const fetchMembers = createAsyncThunk(
  'dashboard/fetchMembers',
  async (params: any = {}, { rejectWithValue }) => {
    try {
      const data = await getMembers(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch members');
    }
  }
);

export const issueBook = createAsyncThunk(
  'dashboard/issueBook',
  async (data: { bookId: string; memberId: string; copyNumber: string; issueType: string; numberOfDays?: number }, { rejectWithValue }) => {
    try {
      const response = await createIssueBook(data);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to issue book');
    }
  }
);

export const approveBookRequest = createAsyncThunk(
  'dashboard/approveBookRequest',
  async (requestId: string, { rejectWithValue }) => {
    try {
      const response = await approveRequest(requestId);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to approve request');
    }
  }
);

export const rejectBookRequest = createAsyncThunk(
  'dashboard/rejectBookRequest',
  async (requestId: string, { rejectWithValue }) => {
    try {
      const response = await rejectRequest(requestId);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to reject request');
    }
  }
);
