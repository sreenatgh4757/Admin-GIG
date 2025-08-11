/* eslint-disable @typescript-eslint/no-explicit-any */
'use server';

import { createSession, deleteSession } from '@/app/lib/session';
import { Login, SigninWithGoogle } from '@/app/lib/utils/api/auth';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().email({ message: 'Invalid email address' }).trim(),
  password: z
    .string()
    .min(8, { message: 'Password must be at least 8 characters' })
    .trim(),
});

const googleSigninSchema = z.object({
  idToken: z.string().trim(),
});

function handleAuthError(error: unknown, defaultMessage: string) {
  if (error instanceof Error) {
    const axiosError = error as any;
    if (axiosError.response?.data) {
      return {
        status: 'error',
        message: axiosError.response.data.message || defaultMessage,
      };
    }
    return {
      status: 'error',
      message: error.message || 'An unexpected error occurred',
    };
  }
  return {
    status: 'error',
    message: 'An unexpected error occurred',
  };
}

export async function login(
  prevState: any,
  data: { email: string; password: string },
) {
  const result = loginSchema.safeParse(data);

  if (!result.success) {
    return {
      errors: result.error.flatten().fieldErrors,
    };
  }
  try {
    const response = await Login(data);

    if (
      response.status === 'success' &&
      Object.keys(response.user).length > 0
    ) {
      const userObject = {
        email: response.user.email,
        userId: response.user._id,
        role: response.user.role,
        token: response.token,
      };

      await createSession(userObject);
    }
    return response;
  } catch (error) {
    return handleAuthError(error, 'Login failed');
  }
}

export async function signinWithGoogle(
  prevState: any,
  data: {
    idToken: string;
  },
) {
  const result = googleSigninSchema.safeParse(data);

  if (!result.success) {
    return {
      errors: result.error.flatten().fieldErrors,
    };
  }
  try {
    const response = await SigninWithGoogle(data);

    if (
      response.status === 'success' &&
      Object.keys(response.user).length > 0
    ) {
      const userObject = {
        email: response.user.email,
        userId: response.user._id,
        role: response.user.role,
        token: response.token,
      };
      await createSession(userObject);
    }
    return response;
  } catch (error) {
    return handleAuthError(error, 'Signin failed');
  }
}

export async function logout() {
  cookies().delete('token');
  await deleteSession();
  redirect('/login');
}
