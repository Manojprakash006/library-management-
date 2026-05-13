import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import Client from '../../api';

export interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
  replyMessage?: string;
  repliedAt?: string;
}

interface LibraryInfo {
  libraryName: string;
  address: string;
  phone: string;
  referencePhone: string;
  email: string;
  membershipEmail: string;
  weekdaysHours: string;
  weekendHours: string;
  holidaysInfo: string;
  googleMapsEmbed: string;
  isHolidayActive: boolean;
  holidayFromDate: string;
  holidayToDate: string;
  privacyPolicy: string;
  termsOfService: string;
  weekdaysOpen: string;
  weekdaysClose: string;
  weekendOpen: string;
  weekendClose: string;
  weekdaysLabel: string;
  weekendLabel: string;
}

interface ContactState {
  messages: ContactMessage[];
  libraryInfo: LibraryInfo | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: ContactState = {
  messages: [],
  libraryInfo: null,
  isLoading: false,
  error: null,
};

export const fetchContactMessages = createAsyncThunk(
  'contact/fetchMessages',
  async (_, { rejectWithValue }) => {
    try {
      const response = await new Client().admin.contact.getAllMessages();
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch messages');
    }
  }
);

export const fetchLibraryInfo = createAsyncThunk(
  'contact/fetchInfo',
  async (_, { rejectWithValue }) => {
    try {
      const response = await new Client().admin.contact.getLibraryInfo();
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch library info');
    }
  }
);

export const updateLibraryInfo = createAsyncThunk(
  'contact/updateInfo',
  async (data: Partial<LibraryInfo>, { rejectWithValue }) => {
    try {
      const response = await new Client().admin.contact.updateLibraryInfo(data);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update library info');
    }
  }
);

export const updateMessageStatus = createAsyncThunk(
  'contact/updateStatus',
  async ({ id, status }: { id: string; status: string }, { rejectWithValue }) => {
    try {
      const response = await new Client().admin.contact.updateMessageStatus(id, status);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update status');
    }
  }
);

export const sendReply = createAsyncThunk(
  'contact/sendReply',
  async ({ id, message }: { id: string; message: string }, { rejectWithValue }) => {
    try {
      const response = await new Client().admin.contact.sendReply(id, message);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to send reply');
    }
  }
);

const contactSlice = createSlice({
  name: 'contact',
  initialState,
  reducers: {
    setLibraryInfo: (state, action) => {
      state.libraryInfo = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchContactMessages.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchContactMessages.fulfilled, (state, action) => {
        state.isLoading = false;
        state.messages = action.payload || [];
      })
      .addCase(fetchContactMessages.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchLibraryInfo.fulfilled, (state, action) => {
        state.libraryInfo = action.payload;
      })
      .addCase(updateLibraryInfo.fulfilled, (state, action) => {
        state.libraryInfo = action.payload;
      })
      .addCase(updateMessageStatus.fulfilled, (state, action) => {
        if (!action.payload?._id) return;
        const index = state.messages.findIndex(m => m._id === action.payload._id);
        if (index !== -1) {
          state.messages[index] = action.payload;
        }
      })
      .addCase(sendReply.fulfilled, (state, action) => {
        if (!action.payload?._id) return;
        const index = state.messages.findIndex(m => m._id === action.payload._id);
        if (index !== -1) {
          state.messages[index] = action.payload;
        }
      });
  },
});

export const { setLibraryInfo } = contactSlice.actions;
export default contactSlice.reducer;
