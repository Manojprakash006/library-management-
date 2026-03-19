import { createAsyncThunk } from "@reduxjs/toolkit";
import Client from "../../../api";
import issueBooksService  from "../services/index";

const client = new Client();
export const fetchIssuedBooks = createAsyncThunk(
  "issueBooks/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
const response = await issueBooksService.getAllIssuedBooks();   
   return response.data; 
    } catch (error: any) {
      return rejectWithValue(error?.response?.data || "Failed to fetch issued books");
    }
  }
);
export const returnBook = createAsyncThunk(
  "issueBooks/return",
  async (id: string, { rejectWithValue }) => {
    try {
      await client.admin.issueBooks.return(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data || "Failed to return book");
    }
  }
);