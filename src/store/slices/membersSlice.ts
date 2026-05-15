import { createSlice } from '@reduxjs/toolkit';
import {
  fetchMembers,
  fetchMemberById,
  addMember,
  editMember,
  removeMember,
} from '../../features/Members/thunks';

interface Member {
  membershipDate: string | undefined;
  booksHeld: number;
  _id: string;
  memberId?: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  joined?: string;
  memberSince?: string;
  createdAt?: string;
  status?: string;
  issuedBooks?: any[];
  activeBookIds?: string[];
  currentlyBorrowed?: number;
  totalBorrowingHistory?: number;
}

interface MembersState {
  members: Member[];
  selectedMember: Member | null;
  isLoading: boolean;
  error: string | null;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const initialState: MembersState = {
  members: [],
  selectedMember: null,
  isLoading: false,
  error: null,
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 0,
};

const membersSlice = createSlice({
  name: 'members',
  initialState,
  reducers: {
    clearMembersError: (state) => {
      state.error = null;
    },
    clearSelectedMember: (state) => {
      state.selectedMember = null;
    },
    setPagination: (state, action) => {
      state.page = action.payload.page;
      state.limit = action.payload.limit;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Members
      .addCase(fetchMembers.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMembers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.members = action.payload.data || [];
        state.total = action.payload.total || 0;
        state.page = action.payload.page || 1;
        state.limit = action.payload.limit || 10;
        state.totalPages = action.payload.totalPages || 0;
      })
      .addCase(fetchMembers.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch Member by ID
      .addCase(fetchMemberById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMemberById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedMember = action.payload;
      })
      .addCase(fetchMemberById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Add Member
      .addCase(addMember.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addMember.fulfilled, (state, action) => {
        state.isLoading = false;
        const newMember = action.payload.data || action.payload;
        state.members.push(newMember);
      })
      .addCase(addMember.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Edit Member
      .addCase(editMember.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(editMember.fulfilled, (state, action) => {
        state.isLoading = false;
        const updatedMember = action.payload.data || action.payload;
        const index = state.members.findIndex((m) => m._id === updatedMember._id);
        if (index !== -1) {
          state.members[index] = updatedMember;
        }
      })
      .addCase(editMember.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Remove Member
      .addCase(removeMember.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(removeMember.fulfilled, (state, action) => {
        state.isLoading = false;
        state.members = state.members.filter((m) => m._id !== action.payload);
      })
      .addCase(removeMember.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export {
  fetchMembers,
  fetchMemberById,
  addMember,
  editMember,
  removeMember,
} from '../../features/Members/thunks';

export const { clearMembersError, clearSelectedMember, setPagination } = membersSlice.actions;
export default membersSlice.reducer;
