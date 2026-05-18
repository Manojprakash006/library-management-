import Client from '../../../api';

const api = new Client();

export const getAllReports = async () => {
  try {
    const response = await api.admin.reports.getAll();
    return response.data?.data || response.data || {};
  } catch (error) {
    console.error('Error fetching reports:', error);
    throw error;
  }
};

export const getDailyIssueReturn = async () => {
  try {
    const response = await api.admin.reports.dailyIssueReturn();
    return response.data?.data || response.data || {};
  } catch (error) {
    console.error('Error fetching daily issue/return report:', error);
    throw error;
  }
};

export const getOverdueReport = async () => {
  try {
    const response = await api.admin.reports.overdue();
    return response.data?.data || response.data || {};
  } catch (error) {
    console.error('Error fetching overdue report:', error);
    throw error;
  }
};

export const getRackInventory = async () => {
  try {
    const response = await api.admin.reports.rackInventory();
    return response.data?.data || response.data || [];
  } catch (error) {
    console.error('Error fetching rack inventory:', error);
    throw error;
  }
};

export const getMemberActivity = async () => {
  try {
    const response = await api.admin.reports.memberActivity();
    return response.data?.data || response.data || {};
  } catch (error) {
    console.error('Error fetching member activity:', error);
    throw error;
  }
};

export const getOverviewReport = async (params?: any) => {
  try {
    const response = await api.admin.reports.overview(params);
    return response.data?.data || response.data || {};
  } catch (error) {
    console.error('Error fetching overview report:', error);
    throw error;
  }
};

export const getStaffReport = async (params?: any) => {
  try {
    const response = await api.admin.reports.staff(params);
    return response.data?.data || response.data || {};
  } catch (error) {
    console.error('Error fetching staff report:', error);
    throw error;
  }
};

export const getBooksReport = async (params?: any) => {
  try {
    const response = await api.admin.reports.books(params);
    return response.data?.data || response.data || {};
  } catch (error) {
    console.error('Error fetching books report:', error);
    throw error;
  }
};

export const getMembersReport = async (params?: any) => {
  try {
    const response = await api.admin.reports.members(params);
    return response.data?.data || response.data || {};
  } catch (error) {
    console.error('Error fetching members report:', error);
    throw error;
  }
};

export const getPaymentsReport = async (params?: any) => {
  try {
    const response = await api.admin.reports.payments(params);
    return response.data?.data || response.data || {};
  } catch (error) {
    console.error('Error fetching payments report:', error);
    throw error;
  }
};

export const getRequestsReport = async (params?: any) => {
  try {
    const response = await api.admin.reports.requests(params);
    return response.data?.data || response.data || {};
  } catch (error) {
    console.error('Error fetching requests report:', error);
    throw error;
  }
};

export const getReviewsReport = async (params?: any) => {
  try {
    const response = await api.admin.reports.reviews(params);
    return response.data?.data || response.data || {};
  } catch (error) {
    console.error('Error fetching reviews report:', error);
    throw error;
  }
};
