import { createSlice } from '@reduxjs/toolkit';
import {
  fetchBooks,
  fetchBookById,
  searchBooksThunk,
  fetchBooksByCategory,
  addBook,
  editBook,
  removeBook,
  fetchCategories,
  fetchBookCopies,
} from '../../features/Books/thunks';

import type { Book } from '../../types/Types';

interface BooksState {
  books: Book[];
  selectedBook: Book | null;
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  categories: string[];
  selectedBookCopies: any[];
}

const initialState: BooksState = {
  books: [],
  selectedBook: null,
  isLoading: false,
  error: null,
  searchQuery: '',
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 0,
  categories: [],
  selectedBookCopies: [],
};

const booksSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {
    clearBooksError: (state) => {
      state.error = null;
    },
    clearSelectedBook: (state) => {
      state.selectedBook = null;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setPagination: (state, action) => {
      state.page = action.payload.page;
      state.limit = action.payload.limit;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Books
      .addCase(fetchBooks.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.isLoading = false;
        const data = action.payload.data || [];
        state.books = [...data].sort((a, b) =>
          new Date(b.createdAt || '').getTime() - new Date(a.createdAt || '').getTime()
        );
        state.total = action.payload.total || 0;
        state.page = action.payload.page || 1;
        state.limit = action.payload.limit || 10;
        state.totalPages = action.payload.totalPages || 0;
      })
      .addCase(fetchBooks.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch Book by ID
      .addCase(fetchBookById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBookById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedBook = action.payload;
      })
      .addCase(fetchBookById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Search Books
      .addCase(searchBooksThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(searchBooksThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        const data = action.payload.data || [];
        state.books = [...data].sort((a, b) =>
          new Date(b.createdAt || '').getTime() - new Date(a.createdAt || '').getTime()
        );
        state.total = action.payload.total || 0;
        state.page = action.payload.page || 1;
        state.limit = action.payload.limit || 10;
        state.totalPages = action.payload.totalPages || 0;
      })
      .addCase(searchBooksThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch Books by Category
      .addCase(fetchBooksByCategory.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBooksByCategory.fulfilled, (state, action) => {
        state.isLoading = false;
        const data = action.payload.data || [];
        state.books = [...data].sort((a, b) =>
          new Date(b.createdAt || '').getTime() - new Date(a.createdAt || '').getTime()
        );
        state.total = action.payload.total || 0;
        state.page = action.payload.page || 1;
        state.limit = action.payload.limit || 10;
        state.totalPages = action.payload.totalPages || 0;
      })
      .addCase(fetchBooksByCategory.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Add Book
      .addCase(addBook.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addBook.fulfilled, (state, action) => {
        state.isLoading = false;
        const newBook = action.payload.data || action.payload;
        state.books.unshift(newBook);
      })
      .addCase(addBook.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Edit Book
      .addCase(editBook.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(editBook.fulfilled, (state, action) => {
        state.isLoading = false;
        const updatedBook = action.payload.data || action.payload;
        const index = state.books.findIndex((book) => book._id === updatedBook._id);
        if (index !== -1) {
          state.books[index] = updatedBook;
        }
      })
      .addCase(editBook.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Remove Book
      .addCase(removeBook.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(removeBook.fulfilled, (state, action) => {
        state.isLoading = false;
        state.books = state.books.filter((book) => book._id !== action.payload);
      })
      .addCase(removeBook.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch Categories
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload || [];
      })
      // Fetch Book Copies
      .addCase(fetchBookCopies.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchBookCopies.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedBookCopies = action.payload || [];
      })
      .addCase(fetchBookCopies.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export {
  fetchBooks,
  fetchBookById,
  searchBooksThunk,
  fetchBooksByCategory,
  addBook,
  editBook,
  removeBook,
  fetchCategories,
  fetchBookCopies,
} from '../../features/Books/thunks';

export const { clearBooksError, clearSelectedBook, setSearchQuery, setPagination } = booksSlice.actions;
export default booksSlice.reducer;
