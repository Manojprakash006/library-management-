import { createAsyncThunk } from '@reduxjs/toolkit';
import Client from '../../api';

const api = new Client();

export const fetchProfile = createAsyncThunk(
  'profile/fetchProfile',
  async (_, { rejectWithValue }) => {
    try {
      const response: any = await api.admin.profile.getProfile();
      return response.data?.data || response.data?.admin || response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch profile');
    }
  }
);

export const updateProfile = createAsyncThunk(
  'profile/updateProfile',
  async (data: any, { rejectWithValue }) => {
    try {
      const response: any = await api.admin.profile.updateProfile(data);
      return response?.data || response?.admin || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update profile');
    }
  }
);
