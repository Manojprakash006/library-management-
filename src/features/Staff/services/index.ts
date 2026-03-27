import Client from '../../../api';

const api = new Client();

export const getAllStaff = async () => {
  try {
    const response = await api.admin.staff.getAll();
    return response.data?.data || response.data || [];
  } catch (error) {
    console.error('Error fetching staff:', error);
    throw error;
  }
};

export const getStaffById = async (id: string) => {
  try {
    const response = await api.admin.staff.getById(id);
    return response.data?.data || response.data;
  } catch (error) {
    console.error('Error fetching staff:', error);
    throw error;
  }
};

export const createStaff = async (data: any) => {
  try {
    const response = await api.admin.staff.create(data);
    return response.data;
  } catch (error) {
    console.error('Error creating staff:', error);
    throw error;
  }
};

export const updateStaff = async (id: string, data: any) => {
  try {
    const response = await api.admin.staff.update(id, data);
    return response.data;
  } catch (error) {
    console.error('Error updating staff:', error);
    throw error;
  }
};

export const deleteStaff = async (id: string) => {
  try {
    const response = await api.admin.staff.delete(id);
    return response.data;
  } catch (error) {
    console.error('Error deleting staff:', error);
    throw error;
  }
};

export const getStaffStats = async () => {
  try {
    const response = await api.admin.staff.getStats();
    return response.data?.data || response.data;
  } catch (error) {
    console.error('Error fetching staff stats:', error);
    throw error;
  }
};
