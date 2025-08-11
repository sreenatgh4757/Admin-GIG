'use server';
import axiosInstance from './axiosInstance';
import { API_BASE_URL } from './config';

export const uploadDocument = async (data: FormData) => {
  try {
    const response = await axiosInstance.post(
      API_BASE_URL + 'user/upload',
      data,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};
