import { createSlice } from '@reduxjs/toolkit';
import {
  fetchBooks,
  fetchBookById,
  searchBooksThunk,
  fetchBooksByCategory,
  addBook,
  editBook,
  removeBook,
} from '../../features/Books/thunks';

interface Book {
  _id: string;
  bookId?: string;
  title: string;
  author: string;
  isbn?: string;
  category: string;
  publisher?: string;
  publishYear?: number;
  edition?: string;
  language?: string;
  pages?: number;
  price?: number;
  rackNumber?: string;
  shelfNumber?: string;
  location?: string;
  status: 'Available' | 'Issued' | 'Reserved' | 'Damaged';
  dateAdded?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface BooksState {
  books: Book[];
  selectedBook: Book | null;
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
}

const initialState: BooksState = {
  books: [],
  selectedBook: null,
  isLoading: false,
  error: null,
  searchQuery: '',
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
        state.books = action.payload;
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
        state.books = action.payload;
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
        state.books = action.payload;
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
        state.books.push(action.payload);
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
        const index = state.books.findIndex((book) => book._id === action.payload._id);
        if (index !== -1) {
          state.books[index] = action.payload;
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
} from '../../features/Books/thunks';

export const { clearBooksError, clearSelectedBook, setSearchQuery } = booksSlice.actions;
export default booksSlice.reducer;
