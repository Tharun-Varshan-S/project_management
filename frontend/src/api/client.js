import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api'
});

let authToken = localStorage.getItem('flowsync_token') || '';

api.interceptors.request.use((config) => {
  if (authToken) {
    config.headers.Authorization = `Bearer ${authToken}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const message = error?.response?.data?.message || error?.message || 'Request failed';

    if (status === 401) {
      setAuthToken('');
      localStorage.removeItem('flowsync_user');
    }

    error.normalizedMessage = message;
    error.normalizedStatus = status;
    return Promise.reject(error);
  }
);

export const setAuthToken = (token) => {
  authToken = token || '';

  if (token) {
    localStorage.setItem('flowsync_token', token);
  } else {
    localStorage.removeItem('flowsync_token');
  }
};

export const getApiErrorMessage = (error) => error?.normalizedMessage || error?.response?.data?.message || error?.message || 'Something went wrong';

export default api;
