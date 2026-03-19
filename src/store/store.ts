import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import dashboardReducer from './slices/dashboardSlice';
import booksReducer from './slices/booksSlice';
import membersReducer from './slices/membersSlice';
import staffReducer from './slices/staffSlice';
import issueBooksReducer from "./slices/issuesbook";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    dashboard: dashboardReducer,
    books: booksReducer,
    members: membersReducer,
    staff: staffReducer,
    IssueBook: issueBooksReducer,
  },
});

export type   RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
