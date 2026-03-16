import Client from '../../../api';

const api = new Client();

export const getAllMembers = async () => {
  try {
    const response = await api.admin.members.getAll();
    return response.data?.data || response.data || [];
  } catch (error) {
    console.error('Error fetching members:', error);
    throw error;
  }
};

export const getMemberById = async (id: string) => {
  try {
    const response = await api.admin.members.getById(id);
    return response.data?.data || response.data;
  } catch (error) {
    console.error('Error fetching member:', error);
    throw error;
  }
};

export const createMember = async (data: any) => {
  try {
    const response = await api.admin.members.create(data);
    return response.data;
  } catch (error) {
    console.error('Error creating member:', error);
    throw error;
  }
};

export const updateMember = async (id: string, data: any) => {
  try {
    const response = await api.admin.members.update(id, data);
    return response.data;
  } catch (error) {
    console.error('Error updating member:', error);
    throw error;
  }
};

export const deleteMember = async (id: string) => {
  try {
    const response = await api.admin.members.delete(id);
    return response.data;
  } catch (error) {
    console.error('Error deleting member:', error);
    throw error;
  }
};
