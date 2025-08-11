'use server';
import axios from 'axios';
import { API_BASE_URL } from './config';
// Set default headers for all axios requests
axios.defaults.headers.common['Content-Type'] = 'application/json';

export interface ResponseTypes {
  status?: string;
  token?: string;
  user?: object;
}

export const Login = async (data: { email: string; password: string }) => {
  try {
    const response = await axios.post(API_BASE_URL + 'user/signin', {
      ...data,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const Signup = async (data: {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}) => {
  try {
    const response = await axios.post(API_BASE_URL + 'user/signup', {
      ...data,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const SignupWithGoogle = async (data: {
  idToken: string;
  role: string;
  email: string;
  firstName: string;
  lastName: string;
}) => {
  try {
    const response = await axios.post(API_BASE_URL + 'user/signup', {
      ...data,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const SigninWithGoogle = async (data: {
  idToken: string;
}) => {
  try {
    const response = await axios.get(
      API_BASE_URL + 'user/validateGoogleSignin',
      {
        params: {
          token: data.idToken,
        },
      },
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const VerifyEmail = async (data: {
  email: string;
  verificationCode: string;
  isForResetPassword?: boolean;
}) => {
  try {
    const response = await axios.post(API_BASE_URL + 'user/verify', {
      ...data,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const SendEmailVerification = async (data: { email: string }) => {
  try {
    const response = await axios.post(
      API_BASE_URL + 'user/resendVerification',
      {
        ...data,
      },
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const ResetPassword = async (data: {
  token: string;
  password: string;
}) => {
  try {
    const apiService = axios.create({
      baseURL: API_BASE_URL,
      headers: { Authorization: `Bearer ${data.token}` },
    });

    const response = await apiService.post(
      API_BASE_URL + 'user/resetPassword',
      {
        password: data.password,
      },
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};
