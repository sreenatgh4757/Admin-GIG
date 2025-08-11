'use server';
import axiosInstance from '../axiosInstance';
import { API_BASE_URL } from '../config';

export const getUsersForAdmin = async (
  search: string,
  status: string,
  pageNumber: number,
) => {
  try {
    const url: URL = new URL(API_BASE_URL + 'admin/users');
    url.searchParams.set('pageSize', '10');

    if (search) url.searchParams.set('searchString', search);
    if (status) url.searchParams.set('status', status);
    if (pageNumber) url.searchParams.set('pageNumber', pageNumber.toString());

    const response = await axiosInstance.get(url.toString());
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getUserDetails = async (userId: string) => {
  try {
    const url: URL = new URL(API_BASE_URL + 'admin/user/details');
    url.searchParams.set('userId', userId);
    const response = await axiosInstance.get(url.toString());
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateUserStatus = async (userId: string, status: string) => {
  try {
    const response = await axiosInstance.put(
      API_BASE_URL + `admin/user/updateStatus`,
      {
        userId,
        status,
      },
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};
