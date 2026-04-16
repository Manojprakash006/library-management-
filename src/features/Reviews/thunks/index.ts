import { createAsyncThunk } from '@reduxjs/toolkit';
import { getReviewsByBookId, deleteReview } from '../services';

export const fetchReviewsByBookId = createAsyncThunk(
  'reviews/fetchReviewsByBookId',
  async ({ id, params }: { id: string; params?: any }, { rejectWithValue }) => {
    try {
      const data = await getReviewsByBookId(id, params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch reviews');
    }
  }
);

export const removeReview = createAsyncThunk(
  'reviews/removeReview',
  async (id: string, { rejectWithValue }) => {
    try {
      await deleteReview(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete review');
    }
  }
);
