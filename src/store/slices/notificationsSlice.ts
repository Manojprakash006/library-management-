import { createSlice } from '@reduxjs/toolkit';
import {
  fetchMemberNotifications,
  fetchUnreadNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
} from '../../features/Notifications/thunks';

interface NotificationItem {
  _id: string;
  title?: string;
  message: string;
  read: boolean;
  createdAt: string;
  type?: string;
  link?: string;
}

interface NotificationsState {
  notifications: NotificationItem[];
  unreadCount: number;
  isLoading: boolean;
  error: string | null;
}

const initialState: NotificationsState = {
  notifications: [],
  unreadCount: 0,
  isLoading: false,
  error: null,
};

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    clearNotificationsError: (state) => {
      state.error = null;
    },
    // Optional client-side only clear
    clearAllNotifications: (state) => {
      state.notifications = [];
      state.unreadCount = 0;
    },
    addNotification: (state, action) => {
      state.notifications = [action.payload, ...state.notifications];
      if (!action.payload.read) {
        state.unreadCount += 1;
      }
    },
    setUnreadCount: (state, action) => {
      if (typeof action.payload === 'object' && action.payload !== null) {
        state.unreadCount = action.payload.count ?? state.unreadCount;
      } else {
        state.unreadCount = action.payload || 0;
      }
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch All
      .addCase(fetchMemberNotifications.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMemberNotifications.fulfilled, (state, action) => {
        state.isLoading = false;
        state.notifications = action.payload || [];
        state.unreadCount = state.notifications.filter(n => !n.read).length;
      })
      .addCase(fetchMemberNotifications.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      
      // Fetch Unread
      .addCase(fetchUnreadNotifications.fulfilled, (state, action) => {
        const unreadItems = action.payload || [];
        state.unreadCount = unreadItems.length;
        // Optionally map them if the specific payload handles just unread items
      })
      
      // Mark as Read
      .addCase(markNotificationAsRead.fulfilled, (state, action) => {
        const { id } = action.payload;
        const notification = state.notifications.find(n => n._id === id);
        if (notification && !notification.read) {
          notification.read = true;
          state.unreadCount = Math.max(0, state.unreadCount - 1);
        }
      })
      
      // Mark All Read
      .addCase(markAllNotificationsAsRead.fulfilled, (state) => {
        state.notifications.forEach(n => {
          n.read = true;
        });
        state.unreadCount = 0;
      });
  },
});

export const { 
  clearNotificationsError, 
  clearAllNotifications, 
  addNotification, 
  setUnreadCount 
} = notificationsSlice.actions;
export default notificationsSlice.reducer;
