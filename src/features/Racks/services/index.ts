import Client from '../../../api';

const api = new Client();

export const getAllRacks = async () => {
  try {
    const response = await api.admin.racks.getAll();
    return response.data?.data || response.data || [];
  } catch (error) {
    console.error('Error fetching racks:', error);
    throw error;
  }
};

export const getRackByNumber = async (rackNumber: string) => {
  try {
    const response = await api.admin.racks.getByNumber(rackNumber);
    return response.data?.data || response.data;
  } catch (error) {
    console.error('Error fetching rack:', error);
    throw error;
  }
};
