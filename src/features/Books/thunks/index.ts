import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  getAllBooks,
  getBookById,
  searchBooks,
  getBooksByCategory,
  createBook,
  updateBook,
  deleteBook,
  getAllCategories,
  getBookCopies,
} from '../services';

export const fetchBookCopies = createAsyncThunk(
  'books/fetchBookCopies',
  async (id: string, { rejectWithValue }) => {
    try {
      const data = await getBookCopies(id);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch book copies');
    }
  }
);

export const fetchCategories = createAsyncThunk(
  'books/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const data = await getAllCategories();
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch categories');
    }
  }
);

export const fetchBooks = createAsyncThunk(
  'books/fetchBooks',
  async (params: any, { rejectWithValue }) => {
    try {
      const data = await getAllBooks(params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch books');
    }
  }
);

export const fetchBookById = createAsyncThunk(
  'books/fetchBookById',
  async (id: string, { rejectWithValue }) => {
    try {
      const data = await getBookById(id);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch book');
    }
  }
);

export const searchBooksThunk = createAsyncThunk(
  'books/searchBooks',
  async ({ query, params }: { query: string; params?: any }, { rejectWithValue }) => {
    try {
      const data = await searchBooks(query, params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to search books');
    }
  }
);

export const fetchBooksByCategory = createAsyncThunk(
  'books/fetchBooksByCategory',
  async ({ category, params }: { category: string; params?: any }, { rejectWithValue }) => {
    try {
      const data = await getBooksByCategory(category, params);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch books by category');
    }
  }
);

export const addBook = createAsyncThunk(
  'books/addBook',
  async (bookData: any, { rejectWithValue }) => {
    try {
      const data = await createBook(bookData);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create book');
    }
  }
);

export const editBook = createAsyncThunk(
  'books/editBook',
  async ({ id, data }: { id: string; data: any }, { rejectWithValue }) => {
    try {
      const response = await updateBook(id, data);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update book');
    }
  }
);

export const removeBook = createAsyncThunk(
  'books/removeBook',
  async (id: string, { rejectWithValue }) => {
    try {
      await deleteBook(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete book');
    }
  }
);
