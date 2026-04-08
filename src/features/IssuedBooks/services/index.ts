import Client from '../../../api';

const api = new Client();

export const getAllIssues = async () => {
  try {
    const response = await api.admin.issueBooks.getAll();
    return response.data?.data || response.data || [];
  } catch (error) {
    console.error('Error fetching issues:', error);
    throw error;
  }
};

export const getIssueById = async (id: string) => {
  try {
    const response = await api.admin.issueBooks.getById(id);
    return response.data?.data || response.data;
  } catch (error) {
    console.error('Error fetching issue:', error);
    throw error;
  }
};

export const getRecentIssues = async () => {
  try {
    const response = await api.admin.issueBooks.getRecent();
    return response.data?.data || response.data || [];
  } catch (error) {
    console.error('Error fetching recent issues:', error);
    throw error;
  }
};

export const getOverdueIssues = async () => {
  try {
    const response = await api.admin.issueBooks.getOverdue();
    return response.data?.data || response.data || [];
  } catch (error) {
    console.error('Error fetching overdue issues:', error);
    throw error;
  }
};

export const getOverdueCount = async () => {
  try {
    const response = await api.admin.issueBooks.getAllOverdue();
    return response.data?.data || response.data;
  } catch (error) {
    console.error('Error fetching overdue count:', error);
    throw error;
  }
};

export const getIssuesCount = async () => {
  try {
    const response = await api.admin.issueBooks.getByDateCount();
    return response.data?.data || response.data;
  } catch (error) {
    console.error('Error fetching issues count:', error);
    throw error;
  }
};

export const createIssue = async (data: { bookId: string; memberId: string; issueType: string; numberOfDays?: number }) => {
  try {
    const response = await api.admin.issueBooks.create(data);
    return response.data;
  } catch (error) {
    console.error('Error creating issue:', error);
    throw error;
  }
};

export const updateIssue = async (id: string, data: any) => {
  try {
    const response = await api.admin.issueBooks.update(id, data);
    return response.data;
  } catch (error) {
    console.error('Error updating issue:', error);
    throw error;
  }
};

export const returnIssue = async (id: string) => {
  try {
    const response = await api.admin.issueBooks.return(id);
    return response.data;
  } catch (error) {
    console.error('Error returning issue:', error);
    throw error;
  }
};

export const deleteIssue = async (id: string) => {
  try {
    const response = await api.admin.issueBooks.delete(id);
    return response.data;
  } catch (error) {
    console.error('Error deleting issue:', error);
    throw error;
  }
};

export const getIssuesByMember = async (memberId: string) => {
  try {
    const response = await api.admin.issueBooks.getByMember(memberId);
    return response.data?.data || response.data || [];
  } catch (error) {
    console.error('Error fetching issues by member:', error);
    throw error;
  }
};
