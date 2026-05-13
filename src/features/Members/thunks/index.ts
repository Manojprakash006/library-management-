import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  getAllMembers,
  getMemberById,
  createMember,
  updateMember,
  deleteMember,
} from '../services';

export const fetchMembers = createAsyncThunk(
  'members/fetchMembers',
  async (params: any = {}, { rejectWithValue }) => {
    try {
      const data = await getAllMembers(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch members');
    }
  }
);

export const fetchMemberById = createAsyncThunk(
  'members/fetchMemberById',
  async (id: string, { rejectWithValue }) => {
    try {
      const data = await getMemberById(id);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch member');
    }
  }
);

export const addMember = createAsyncThunk(
  'members/addMember',
  async (memberData: any, { rejectWithValue }) => {
    try {
      const data = await createMember(memberData);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create member');
    }
  }
);

export const editMember = createAsyncThunk(
  'members/editMember',
  async ({ id, data }: { id: string; data: any }, { rejectWithValue }) => {
    try {
      const response = await updateMember(id, data);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update member');
    }
  }
);

export const removeMember = createAsyncThunk(
  'members/removeMember',
  async (id: string, { rejectWithValue }) => {
    try {
      await deleteMember(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete member');
    }
  }
);
