'use client';
import { logout } from '@/app/(auth)/login/action';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import setAuthorizationHeaders from './api/setAuthHeaders';

export default function HandleAuth({}) {
  const router = useRouter();

  const getAuthToken = async () => {
    const token = localStorage.getItem('authToken');
    if (token) {
      setAuthorizationHeaders(token);
    } else {
      setAuthorizationHeaders(null);

      await logout();
      router.push('/login');
    }
  };

  useEffect(() => {
    getAuthToken();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
