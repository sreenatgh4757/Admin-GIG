'use server';
import axiosInstance from '../axiosInstance';
import { API_BASE_URL } from '../config';

export const getInvoicesForAdmin = async (
  search: string,
  status: string,
  pageNumber: number,
) => {
  try {
    const url: URL = new URL(API_BASE_URL + 'admin/invoices');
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