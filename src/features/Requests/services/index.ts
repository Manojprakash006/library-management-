import Client from '../../../api';

const api = new Client();

export const getAllRequests = async (params?: any) => {
  try {
    const response = await api.admin.bookRequests.getAll(params);
    return response.data;
  } catch (error) {
    console.error('Error fetching requests:', error);
    throw error;
  }
};

export const getRequestById = async (id: string) => {
  try {
    const response = await api.admin.bookRequests.getById(id);
    return response.data?.data || response.data;
  } catch (error) {
    console.error('Error fetching request:', error);
    throw error;
  }
};

export const getPendingRequestsCount = async () => {
  try {
    const response = await api.admin.bookRequests.getPending();
    return response.data?.data || response.data;
  } catch (error) {
    console.error('Error fetching pending count:', error);
    throw error;
  }
};

export const createRequest = async (data: any) => {
  try {
    const response = await api.admin.bookRequests.create(data);
    return response.data;
  } catch (error) {
    console.error('Error creating request:', error);
    throw error;
  }
};

export const updateRequest = async (id: string, data: any) => {
  try {
    const response = await api.admin.bookRequests.update(id, data);
    return response.data;
  } catch (error) {
    console.error('Error updating request:', error);
    throw error;
  }
};

export const deleteRequest = async (id: string) => {
  try {
    const response = await api.admin.bookRequests.delete(id);
    return response.data;
  } catch (error) {
    console.error('Error deleting request:', error);
    throw error;
  }
};

export const approveRequest = async (id: string, data?: {renewDays?: number}) => {
  try {
    const response = await api.admin.bookRequests.approve(id, data);
    return response;
  } catch (error) {
    console.error('Error approving request:', error);
    throw error;
  }
};

export const rejectRequest = async (id: string) => {
  try {
    const response = await api.admin.bookRequests.reject(id);
    return response.data;
  } catch (error) {
    console.error('Error rejecting request:', error);
    throw error;
  }
};
