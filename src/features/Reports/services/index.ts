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

<<<<<<< HEAD
export const getOverviewReport = async (params?: any) => {
  try {
    const response = await api.admin.reports.overview(params);
    return response.data?.data || response.data || {};
  } catch (error) {
    console.error('Error fetching overview report:', error);
=======
export const getStaffPerformanceReport = async (params?: any) => {
  try {
    const response = await api.admin.reports.staffPerformance(params);
    return response.data?.data || response.data || [];
  } catch (error) {
    console.error('Error fetching staff performance:', error);
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
    throw error;
  }
};

<<<<<<< HEAD
export const getStaffReport = async (params?: any) => {
  try {
    const response = await api.admin.reports.staff(params);
    return response.data?.data || response.data || {};
  } catch (error) {
    console.error('Error fetching staff report:', error);
=======
export const getBooksPerformanceReport = async (params?: any) => {
  try {
    const response = await api.admin.reports.booksPerformance(params);
    return response.data?.data || response.data || [];
  } catch (error) {
    console.error('Error fetching books performance:', error);
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
    throw error;
  }
};

<<<<<<< HEAD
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
=======
export const getMembersPerformanceReport = async (params?: any) => {
  try {
    const response = await api.admin.reports.membersPerformance(params);
    return response.data?.data || response.data || [];
  } catch (error) {
    console.error('Error fetching members performance:', error);
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
    throw error;
  }
};

export const getPaymentsReport = async (params?: any) => {
  try {
    const response = await api.admin.reports.payments(params);
<<<<<<< HEAD
    return response.data?.data || response.data || {};
=======
    return response.data?.data || response.data || [];
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
  } catch (error) {
    console.error('Error fetching payments report:', error);
    throw error;
  }
};

export const getRequestsReport = async (params?: any) => {
  try {
    const response = await api.admin.reports.requests(params);
<<<<<<< HEAD
    return response.data?.data || response.data || {};
=======
    return response.data?.data || response.data || [];
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
  } catch (error) {
    console.error('Error fetching requests report:', error);
    throw error;
  }
};

export const getReviewsReport = async (params?: any) => {
  try {
    const response = await api.admin.reports.reviews(params);
<<<<<<< HEAD
    return response.data?.data || response.data || {};
=======
    return response.data?.data || response.data || [];
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
  } catch (error) {
    console.error('Error fetching reviews report:', error);
    throw error;
  }
};
<<<<<<< HEAD
=======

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
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
