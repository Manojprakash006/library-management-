import Client from '../../../api';

const api = new Client();

export const getAllBooks = async () => {
  try {
    const response = await api.admin.books.getAll();
    return response.data?.data || response.data || [];
  } catch (error) {
    console.error('Error fetching books:', error);
    throw error;
  }
};

export const getBookById = async (id: string) => {
  try {
    const response = await api.admin.books.getById(id);
    return response.data?.data || response.data;
  } catch (error) {
    console.error('Error fetching book:', error);
    throw error;
  }
};

export const searchBooks = async (query: string) => {
  try {
    const response = await api.admin.books.search(query);
    return response.data?.data || response.data || [];
  } catch (error) {
    console.error('Error searching books:', error);
    throw error;
  }
};

export const getBooksByCategory = async (category: string) => {
  try {
    const response = await api.admin.books.getByCategory(category);
    return response.data?.data || response.data || [];
  } catch (error) {
    console.error('Error fetching books by category:', error);
    throw error;
  }
};

export const createBook = async (data: any) => {
  try {
    const response = await api.admin.books.create(data);
    return response.data;
  } catch (error) {
    console.error('Error creating book:', error);
    throw error;
  }
};

export const updateBook = async (id: string, data: any) => {
  try {
    const response = await api.admin.books.update(id, data);
    return response.data;
  } catch (error) {
    console.error('Error updating book:', error);
    throw error;
  }
};

export const deleteBook = async (id: string) => {
  try {
    const response = await api.admin.books.delete(id);
    return response.data;
  } catch (error) {
    console.error('Error deleting book:', error);
    throw error;
  }
};
