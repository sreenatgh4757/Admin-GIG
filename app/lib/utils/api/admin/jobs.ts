'use server';
import axiosInstance from '../axiosInstance';
import { API_BASE_URL } from '../config';

export const getJobsForAdmin = async (
  search: string,
  status: string,
  pageNumber: number,
) => {
  try {
    const url: URL = new URL(API_BASE_URL + 'admin/jobs');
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

export const getJobDetails = async (jobId: string) => {
  try {
    const url: URL = new URL(API_BASE_URL + 'admin/job/details');
    url.searchParams.set('jobId', jobId);
    const response = await axiosInstance.get(url.toString());
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateJobStatus = async (
  jobId: string,
  status: string,
) => {
  try {
    const response = await axiosInstance.put(
      API_BASE_URL + `admin/job/updateStatus`,
      {
        jobId,
        status,
      },
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};
