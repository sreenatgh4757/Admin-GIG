/* eslint-disable @typescript-eslint/no-explicit-any */
'use server';

import {
  ResetPassword,
  SendEmailVerification,
  VerifyEmail,
} from '@/app/lib/utils/api/auth';
import { z } from 'zod';

const emailSchema = z.object({
  email: z.string().email({ message: 'Invalid email address' }).trim(),
});

const verifyEmailSchema = z.object({
  email: z.string().email({ message: 'Invalid email address' }).trim(),
  verificationCode: z
    .string()
    .trim()
    .min(6, { message: 'Invalid OTP' })
    .max(6, { message: 'Invalid OTP' }),
  isForResetPassword: z.boolean().optional(),
});

const resetPasswordSchema = z.object({
  token: z.string().trim(),
  newPassword: z
    .string()
    .min(8, { message: 'Password must be at least 8 characters' })
    .trim(),
  confirmPassword: z
    .string()
    .min(8, { message: 'Password must be at least 8 characters' })
    .trim(),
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

export async function sendEmailVerification(
  prevState: any,
  data: { email: string },
) {
  const result = emailSchema.safeParse(data);

  if (!result.success) {
    return {
      errors: result.error.flatten().fieldErrors,
    };
  }
  try {
    const response = await SendEmailVerification(data);

    if (response.status === 'success') {
      return response;
    }
  } catch (error) {
    return handleAuthError(error, 'Send email verification failed');
  }
}

export async function verifyEmail(
  prevState: any,
  data: {
    email: string;
    verificationCode: string;
    isForResetPassword?: boolean;
  },
) {
  const result = verifyEmailSchema.safeParse(data);

  if (!result.success) {
    return {
      errors: result.error.flatten().fieldErrors,
    };
  }
  try {
    const response = await VerifyEmail(data);
    if (response.status === 'success') {
      return response;
    }
  } catch (error) {
    return handleAuthError(error, 'Verify email failed');
  }
}

export async function resetPassword(
  prevState: any,
  data: { token: string; newPassword: string; confirmPassword: string },
) {
  const result = resetPasswordSchema.safeParse(data);

  if (!result.success) {
    return {
      errors: result.error.flatten().fieldErrors,
    };
  }
  try {
    const response = await ResetPassword({
      token: data.token,
      password: data.newPassword,
    });

    if (response.status === 'success') {
      return response;
    }
  } catch (error) {
    return handleAuthError(error, 'Reset password failed');
  }
}
