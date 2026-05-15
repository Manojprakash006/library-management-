import { configureStore } from '@reduxjs/toolkit';

import authReducer from './slices/authSlice';

import dashboardReducer from './slices/dashboardSlice';

import booksReducer from './slices/booksSlice';

import membersReducer from './slices/membersSlice';

import staffReducer from './slices/staffSlice';

import issuedBooksReducer from './slices/issuedBooksSlice';

import requestsReducer from './slices/requestsSlice';

import racksReducer from './slices/racksSlice';

import reportsReducer from './slices/reportsSlice';

import activityLogsReducer from './slices/activityLogsSlice';

import profileReducer from './slices/profileSlice';

import notificationsReducer from './slices/notificationsSlice';
import paymentsReducer from './slices/paymentsSlice';
import reviewsReducer from './slices/reviewsSlice';
import configReducer from './slices/configSlice';
import contactReducer from './slices/contactSlice';
import systemSettingsReducer from './slices/systemSettingsSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    dashboard: dashboardReducer,
    books: booksReducer,
    members: membersReducer,
    staff: staffReducer,
    issuedBooks: issuedBooksReducer,
    requests: requestsReducer,
    racks: racksReducer,
    reports: reportsReducer,
    activityLogs: activityLogsReducer,
    profile: profileReducer,
    notifications: notificationsReducer,
    payments: paymentsReducer,
    reviews: reviewsReducer,
    config: configReducer,
    contact: contactReducer,
    systemSettings: systemSettingsReducer,
  },
});


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
