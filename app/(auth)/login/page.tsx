/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { ButtonType } from '@/app/lib/definitions';
import { KeyDark, UserDark } from '@/public/assets';
import CustomButton from '@/ui/components/atoms/CustomButton';
import CustomTextField from '@/ui/components/atoms/CustomTextField';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { login } from './action';

export default function Home() {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [errors, setErrors] = useState<any>('');
  const [loadingStates, setLoadingStates] = useState({
    emailLogin: false,
  });
  const router = useRouter();

  const setLoading = (key: keyof typeof loadingStates, value: boolean) => {
    setLoadingStates((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async () => {
    try {
      setLoading('emailLogin', true);
      setErrors({}); // Clear previous errors

      // Type the response properly
      const res = await login(null, { email, password });

      if (!res) {
        throw new Error('No response from server');
      }

      if (res.errors) {
        setErrors(res.errors);
        return;
      }

      if (res.token && res.status === 'success') {
        // Use replace instead of push to prevent going back to login page

        // TODO: remove this
        localStorage.setItem('authToken', res.token);

        router.replace('/dashboard');
      } else {
        if (res.status === 'error') {
          alert(res.message);
        }
      }
    } catch (error: any) {
      console.log(error, 'error');
    } finally {
      setLoading('emailLogin', false);
    }
  };

  return (
    <>
      <h2 className="mb-4 text-[28px]">Log In</h2>

      <CustomTextField
        id="email"
        name="email"
        title="Email"
        icon={UserDark}
        value={email}
        onChange={(val) => {
          setEmail(val as string);
          setErrors({ ...errors, email: '' });
        }}
        placeHolder="Enter your email"
        error={errors.email}
      />
      <CustomTextField
        id="password"
        name="password"
        icon={KeyDark}
        title="Password"
        value={password}
        onChange={(val) => {
          setPassword(val as string);
          setErrors({ ...errors, password: '' });
        }}
        placeHolder="Password"
        // type={showPassword ? 'text' : 'password'}
        error={errors.password}
      />

      {/* <div className="flex flex-row justify-end mb-2">
        {!false && (
          <span
            className="text-sm font-light"
            onClick={() => {
              router.push('/forgot');
            }}
          >
            Forgot Password?
          </span>
        )}
      </div> */}

      <div className="flex flex-row justify-end mt-4">
        <CustomButton
          onClick={handleSubmit}
          buttonType={ButtonType.Primary}
          title="Log In"
          disabled={loadingStates.emailLogin || errors.email || errors.password}
          isLoading={loadingStates.emailLogin}
        />
      </div>
    </>
  );
}
