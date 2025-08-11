'use server';
import axiosInstance from '../axiosInstance';
import { API_BASE_URL } from '../config';

export const getCompaniesForAdmin = async (
  search: string,
  status: string,
  pageNumber: number,
) => {
  try {
    const url: URL = new URL(API_BASE_URL + 'admin/companies');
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

export const getCompanyDetails = async (companyId: string) => {
  try {
    const url: URL = new URL(API_BASE_URL + 'admin/company/details');
    url.searchParams.set('companyId', companyId);
    const response = await axiosInstance.get(url.toString());
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateCompanyStatus = async (
  companyId: string,
  status: string,
) => {
  try {
    const response = await axiosInstance.put(
      API_BASE_URL + `admin/company/updateStatus`,
      {
        companyId,
        status,
      },
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};
