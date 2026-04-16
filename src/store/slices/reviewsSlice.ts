import { createSlice } from '@reduxjs/toolkit';
import { fetchReviewsByBookId, removeReview } from '../../features/Reviews/thunks';

interface Review {
  _id: string;
  bookId: string;
  memberId: any;
  memberName?: string;
  rating: number;
  reviewTitle?: string;
  review: string;
  createdAt: string;
}

interface ReviewsState {
  reviews: Review[];
  isLoading: boolean;
  error: string | null;
}

const initialState: ReviewsState = {
  reviews: [],
  isLoading: false,
  error: null,
};

const reviewsSlice = createSlice({
  name: 'reviews',
  initialState,
  reducers: {
    clearReviews: (state) => {
      state.reviews = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchReviewsByBookId.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchReviewsByBookId.fulfilled, (state, action) => {
        state.isLoading = false;
        // The API might return { data: Review[] } or just Review[]
        state.reviews = action.payload.data || action.payload || [];
      })
      .addCase(fetchReviewsByBookId.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(removeReview.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(removeReview.fulfilled, (state, action) => {
        state.isLoading = false;
        state.reviews = state.reviews.filter(review => review._id !== action.payload);
      })
      .addCase(removeReview.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearReviews } = reviewsSlice.actions;
export default reviewsSlice.reducer;
