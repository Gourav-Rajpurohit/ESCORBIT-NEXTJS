import api from './api';

/**
 * Service to handle contact form submissions.
 */
export const submitContactForm = async (data) => {
  try {
    const response = await api.post('/contact', data);
    return response.data;
  } catch (error) {
    console.error('Failed to submit contact form', error);
    throw error;
  }
};
