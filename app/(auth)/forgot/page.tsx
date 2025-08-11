/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { ButtonType } from '@/app/lib/definitions';
import { UserDark } from '@/public/assets';
import CustomButton from '@/ui/components/atoms/CustomButton';
import CustomTextField from '@/ui/components/atoms/CustomTextField';
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import { resetPassword, sendEmailVerification, verifyEmail } from './action';

export default function Home() {
  const [email, setEmail] = useState<any>('');
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [step, setStep] = useState(0);
  const array = [1, 2, 3, 4, 5, 6];
  const inputRefs = useRef<any>([]);
  const [otp, setOtp] = useState<any>([]);
  const [errors, setErrors] = useState<any>('');
  const [isLoading, setIsLoading] = useState(false);
  const [resetPasswordToken, setResetPasswordToken] = useState<any>('');
  const [newPassword, setNewPassword] = useState<any>('');
  const [confirmPassword, setConfirmPassword] = useState<any>('');
  const router = useRouter();

  const handleSubmit = async () => {
    try {
      setIsLoading(true);
      setErrors({}); // Clear previous errors

      // Type the response properly
      const res = await sendEmailVerification(null, { email });

      if (!res) {
        throw new Error('No response from server');
      }

      if (res.errors) {
        setErrors(res.errors);
        return;
      }

      if (res.status === 'success') {
        setStep(1);
      } else {
        alert(res.message);
      }
    } catch (error) {
      setErrors('Something went wrong');
      console.log(error, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = async (index: number, event: any) => {
    const value = event.target.value;
    otp[index] = value;
    setOtp([...otp]); // Create a new array to ensure state update

    // Only submit if it's the last input AND the user is typing a number (not backspacing)
    if (index === array.length - 1 && value !== '') {
      handleOtpSubmit();
    }

    // If the value is a single digit, focus on the next input
    if (value.length === 1 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index: number, event: any) => {
    if (event.key === 'Backspace' && event.target.value.length === 0) {
      // Create a new array copy and set the current index to empty
      const newOtp = [...otp];
      newOtp[index] = null;
      setOtp(newOtp);

      // Move focus back if not at first input
      if (index > 0) {
        inputRefs.current[index - 1].focus();
      }
    }
  };

  const handleOtpSubmit = async () => {
    setErrors({});
    if (!email) {
      alert("Email doesn't exist");
      router.push('/forgot');
    }

    // Replace array to string conversion
    const otpString = otp.join('');
    try {
      setIsLoading(true);

      const res = await verifyEmail(null, {
        email,
        verificationCode: otpString,
        isForResetPassword: true,
      });

      if (res.errors) {
        setErrors(res.errors);
        return;
      }

      if (res.status === 'success') {
        setStep(2);
        setResetPasswordToken(res.token);
      } else {
        alert(res.message);
      }
    } catch (error) {
      setErrors('Something went wrong');
      console.log(error, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async () => {
    try {
      setErrors({});
      setIsLoading(true);
      if (!newPassword || !confirmPassword) {
        setErrors({
          newPassword: 'Password is required',
          confirmPassword: 'Confirm Password is required',
        });
        return;
      } else if (newPassword !== confirmPassword) {
        setErrors({
          confirmPassword: 'Password do not match',
        });
        return;
      }
      const res = await resetPassword(null, {
        token: resetPasswordToken,
        newPassword,
        confirmPassword,
      });

      if (res.errors) {
        setErrors(res.errors);
        return;
      }

      if (res.status === 'success') {
        alert('Password reset successful, login to continue');
        router.push('/login');
      } else {
        alert(res.message);
      }
    } catch (error) {
      setErrors('Something went wrong');
      console.log(error, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {step === 0 && (
        <>
          <h2 className="my-4 text-[24px]">Forgot Password</h2>
          <div className="flex flex-row my-4">
            <p className="text-sm font-light text-[#555]">
              Enter your email address and we will send you a link to reset your
              password.
            </p>
          </div>
          <CustomTextField
            id="email"
            name="email"
            title="Email"
            icon={UserDark}
            value={email}
            onChange={(val) => setEmail(val)}
            placeHolder="Enter your email"
            error={errors.email}
          />

          <div className="flex flex-row justify-end my-2"></div>

          <CustomButton
            onClick={handleSubmit}
            buttonType={ButtonType.Primary}
            title="Send"
            disabled={isLoading}
            isLoading={isLoading}
          />

          {/* <span>{error}</span> */}

          <div className="flex flex-row gap-2 items-center justify-center mt-4">
            <span className="text-sm font-normal text-[#777]">
              Don&apos;t have an account?{' '}
              <span
                onClick={() => {
                  router.push('/signup');
                }}
                className="text-black font-semibold"
              >
                Sign Up
              </span>
            </span>
          </div>
        </>
      )}
      {step === 1 && (
        <>
          <h2 className="my-4 text-[24px]">Please Check your Mail</h2>
          <div className="flex flex-row my-4">
            <p className="font-light text-[#555] text-sm mb-4">
              We&apos;ve sent a 6 digit confirmation code to {email}. Make sure
              you enter the correct code
            </p>
          </div>
          <div className="flex flex-row gap-2 ">
            {array.map((val, index) => {
              return (
                <input
                  key={index}
                  className=" w-[50px] h-[50px] border rounded-xl text-center border-[#aaa]"
                  maxLength={1}
                  type="text"
                  ref={(el) => {
                    inputRefs.current[index] = el;
                  }}
                  onChange={(event) => handleInputChange(index, event)}
                  onKeyDown={(event) => handleKeyDown(index, event)}
                  value={otp[index]}
                />
              );
            })}
          </div>
          <div className="flex flex-row my-2">
            <button
              onClick={async () => {
                // await handleResend();
              }}
              className="text-[#333] font-normal text-sm hover:font-semibold hover:text-primary pl-1"
            >
              Resend code
            </button>
          </div>
        </>
      )}
      {step === 2 && (
        <>
          <h2 className="my-4 text-[24px]">Reset Password</h2>
          <div className="flex flex-row my-4">
            <p className="text-sm font-light text-[#555] mb-4">
              Please enter details to set a new password
            </p>
          </div>
          <CustomTextField
            id="newPassword"
            name="newPassword"
            title="New Password"
            icon={UserDark}
            value={newPassword}
            onChange={(val) => {
              setNewPassword(val as string);
              setErrors({ ...errors, newPassword: '' });
            }}
            placeHolder="Enter your new password"
            error={errors.newPassword}
          />
          <CustomTextField
            id="confirmPassword"
            name="confirmPassword"
            title="Confirm Password"
            icon={UserDark}
            value={confirmPassword}
            onChange={(val) => {
              setConfirmPassword(val as string);
              setErrors({ ...errors, confirmPassword: '' });
            }}
            placeHolder="Enter your confirm password"
            error={errors.confirmPassword}
          />

          <div className="flex flex-row justify-end my-2"></div>

          <CustomButton
            onClick={handleResetPassword}
            buttonType={ButtonType.Primary}
            title="Confirm"
            disabled={isLoading}
            isLoading={isLoading}
          />
        </>
      )}
    </>
  );
}
