'use server';
import axios from 'axios';
import { cookies } from 'next/headers';
import { decrypt, SessionPayload } from '../../session';

const axiosInstance = axios.create({});

axiosInstance.interceptors.request.use(
  async (config) => {
    const cookie = cookies().get('session')?.value;
    const session = (await decrypt(cookie)) as SessionPayload;
    if (session?.user?.token) {
      config.headers['Authorization'] = `Bearer ${session.user.token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

export default axiosInstance;
