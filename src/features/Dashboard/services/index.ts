import Client from '../../../api';

const api = new Client();

export const getStatCards = async () => {
  try {
    const response = await api.admin.dashboard.statCards();
    return response.data.data;
  } catch (error) {
    console.error('Error fetching stat cards:', error);
    throw error;
  }
};

export const getRecentBooks = async () => {
  try {
    const response = await api.admin.dashboard.recentBooks();
    return response.data?.data || response.data || [];
  } catch (error) {
    console.error('Error fetching recent books:', error);
    throw error;
  }
};

export const getOverdueBooks = async () => {
  try {
    const response = await api.admin.dashboard.overdueBooks();
    return response.data?.data || response.data || [];
  } catch (error) {
    console.error('Error fetching overdue books:', error);
    throw error;
  }
};

export const getPendingRequests = async () => {
  try {
    const response = await api.admin.dashboard.pendingRequests();
    return response.data?.data || response.data || [];
  } catch (error) {
    console.error('Error fetching pending requests:', error);
    throw error;
  }
};

export const getBooks = async (params?: any) => {
  try {
    const response = await api.admin.books.getAll(params);
    return response.data?.data || response.data || [];
  } catch (error) {
    console.error('Error fetching books:', error);
    throw error;
  }
};

export const getMembers = async (params?: any) => {
  try {
    const response = await api.admin.members.getAll(params);
    return response.data?.data || response.data || [];
  } catch (error) {
    console.error('Error fetching members:', error);
    throw error;
  }
};

export const createIssueBook = async (data: { bookId: string; memberId: string; copyNumber: string; issueType: string; numberOfDays?: number }) => {
  try {
    const response = await api.admin.issueBooks.create(data);
    return response.data;
  } catch (error) {
    console.error('Error issuing book:', error);
    throw error;
  }
};

export const approveRequest = async (requestId: string) => {
  try {
    const response = await api.admin.bookRequests.approve(requestId);
    return response;
  } catch (error) {
    console.error('Error approving request:', error);
    throw error;
  }
};

export const rejectRequest = async (requestId: string) => {
  try {
    const response = await api.admin.bookRequests.reject(requestId);
    return response;
  } catch (error) {
    console.error('Error rejecting request:', error);
    throw error;
  }
};
