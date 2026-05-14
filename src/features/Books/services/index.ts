import Client from '../../../api';

const api = new Client();

export const getAllBooks = async (params?: any) => {
  try {
    const response = await api.admin.books.getAll(params);
    return response.data;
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

export const getBookCopies = async (id: string) => {
  try {
    const response = await api.admin.books.getCopies(id);
    return response.data?.data || response.data;
  } catch (error) {
    console.error('Error fetching copies:', error);
    throw error;
  }
};

export const searchBooks = async (query: string, params?: any) => {
  try {
    const response = await api.admin.books.search(query, params);
    return response.data;
  } catch (error) {
    console.error('Error searching books:', error);
    throw error;
  }
};

export const getBooksByCategory = async (category: string, params?: any) => {
  try {
    const response = await api.admin.books.getByCategory(category, params);
    return response.data;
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

export const getAllCategories = async () => {
  try {
    const response = await api.admin.books.getCategories();
    return response.data?.data || response.data;
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};
