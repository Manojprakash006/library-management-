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
