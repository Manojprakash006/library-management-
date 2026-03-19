import { createSlice } from "@reduxjs/toolkit";
import { fetchIssuedBooks, returnBook } from "../../features/issuebooks/thunks";
interface IssueBook {
  createdAt: string;
  returnDate: string;
//   title: ReactNode;
  title: string;
  member: string;
  _id: string;
  bookTitle: string;
  memberName: string;
  issueDate: string;
  dueDate: string;
  type: string;
  status: string;
}

interface IssueBooksState {
  issuedBooks: IssueBook[];
  isLoading: boolean;
  error: string | null;
}

const initialState: IssueBooksState = {
  issuedBooks: [],
  isLoading: false,
  error: null,
};

const issueBooksSlice = createSlice({
  name: "issueBooks",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // FETCH
      .addCase(fetchIssuedBooks.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchIssuedBooks.fulfilled, (state, action) => {
        state.isLoading = false;
        state.issuedBooks = action.payload;
      })
      .addCase(fetchIssuedBooks.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })

      // RETURN BOOK
      .addCase(returnBook.fulfilled, (state, action) => {
        state.issuedBooks = state.issuedBooks.map((book) =>
          book._id === action.payload
            ? { ...book, status: "Returned" }
            : book
        );
      });
  },
});

export default issueBooksSlice.reducer;