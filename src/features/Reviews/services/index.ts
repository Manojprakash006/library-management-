import Client from '../../../api';

const api = new Client();

export const getReviewsByBookId = async (id: string, params?: any) => {
  try {
    const response = await api.admin.reviews.getReviewsByBookId(id, params);
    return response.data;
  } catch (error) {
    console.error('Error fetching reviews:', error);
    throw error;
  }
};

export const deleteReview = async (id: string) => {
  try {
    const response = await api.admin.reviews.deleteReview(id);
    return response.data;
  } catch (error) {
    console.error('Error deleting review:', error);
    throw error;
  }
};
