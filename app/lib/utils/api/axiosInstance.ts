'use server';
import axios from 'axios';

const axiosInstance = axios.create({});

axiosInstance.interceptors.request.use(
  async (config) => {
    // Remove authentication headers - no auth required
    // You can add a static token here if needed for API calls
    // config.headers['Authorization'] = `Bearer your-static-token`;
    return config;
  },
  (error) => Promise.reject(error),
);

export default axiosInstance;
