import Client from '../../../api';

const api = new Client();

export const getAllReports = async (params?: any) => {
  try {
    const response = await api.admin.reports.getAll(params);
    return response.data?.data || response.data || {};
  } catch (error) {
    console.error('Error fetching reports:', error);
    throw error;
  }
};

export const getDailyIssueReturn = async (params?: any) => {
  try {
    const response = await api.admin.reports.dailyIssueReturn(params);
    return response.data?.data || response.data || {};
  } catch (error) {
    console.error('Error fetching daily issue/return report:', error);
    throw error;
  }
};

export const getOverdueReport = async (params?: any) => {
  try {
    const response = await api.admin.reports.overdue(params);
    return response.data?.data || response.data || {};
  } catch (error) {
    console.error('Error fetching overdue report:', error);
    throw error;
  }
};

export const getRackInventory = async (params?: any) => {
  try {
    const response = await api.admin.reports.rackInventory(params);
    return response.data?.data || response.data || [];
  } catch (error) {
    console.error('Error fetching rack inventory:', error);
    throw error;
  }
};

export const getMemberActivity = async (params?: any) => {
  try {
    const response = await api.admin.reports.memberActivity(params);
    return response.data?.data || response.data || {};
  } catch (error) {
    console.error('Error fetching member activity:', error);
    throw error;
  }
};

export const getStaffPerformanceReport = async (params?: any) => {
  try {
    const response = await api.admin.reports.staffPerformance(params);
    return response.data?.data || response.data || [];
  } catch (error) {
    console.error('Error fetching staff performance:', error);
    throw error;
  }
};

export const getBooksPerformanceReport = async (params?: any) => {
  try {
    const response = await api.admin.reports.booksPerformance(params);
    return response.data?.data || response.data || [];
  } catch (error) {
    console.error('Error fetching books performance:', error);
    throw error;
  }
};

export const getMembersPerformanceReport = async (params?: any) => {
  try {
    const response = await api.admin.reports.membersPerformance(params);
    return response.data?.data || response.data || [];
  } catch (error) {
    console.error('Error fetching members performance:', error);
    throw error;
  }
};

export const getPaymentsReport = async (params?: any) => {
  try {
    const response = await api.admin.reports.payments(params);
    return response.data?.data || response.data || [];
  } catch (error) {
    console.error('Error fetching payments report:', error);
    throw error;
  }
};

export const getRequestsReport = async (params?: any) => {
  try {
    const response = await api.admin.reports.requests(params);
    return response.data?.data || response.data || [];
  } catch (error) {
    console.error('Error fetching requests report:', error);
    throw error;
  }
};

export const getReviewsReport = async (params?: any) => {
  try {
    const response = await api.admin.reports.reviews(params);
    return response.data?.data || response.data || [];
  } catch (error) {
    console.error('Error fetching reviews report:', error);
    throw error;
  }
};

export const getIssuesOverview = async (params?: any) => {
  try {
    const response = await api.admin.reports.issuesOverview(params);
    return response.data?.data || response.data || {};
  } catch (error) {
    console.error('Error fetching issues overview report:', error);
    throw error;
  }
};

export const getBooksOverview = async (params?: any) => {
  try {
    const response = await api.admin.reports.booksOverview(params);
    return response.data?.data || response.data || {};
  } catch (error) {
    console.error('Error fetching books overview report:', error);
    throw error;
  }
};

export const getMembersOverview = async (params?: any) => {
  try {
    const response = await api.admin.reports.membersOverview(params);
    return response.data?.data || response.data || {};
  } catch (error) {
    console.error('Error fetching members overview report:', error);
    throw error;
  }
};

export const getPaymentsOverview = async (params?: any) => {
  try {
    const response = await api.admin.reports.paymentsOverview(params);
    return response.data?.data || response.data || {};
  } catch (error) {
    console.error('Error fetching payments overview report:', error);
    throw error;
  }
};
