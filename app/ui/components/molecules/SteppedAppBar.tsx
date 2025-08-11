'use client';
import { BackDark } from '@/public/assets';
import clsx from 'clsx';
import Image from 'next/image';
import React from 'react';

interface SteppedAppBarProps {
  totalSteps: number;
  currentStep: number;
  onBackPress?: () => void;
  showLogoutIcon?: boolean;
}

const SteppedAppBar: React.FC<SteppedAppBarProps> = ({
  totalSteps,
  currentStep,
  onBackPress,
}) => {
  const steps: number[] = Array.from(
    { length: totalSteps },
    (_, index) => index + 1,
  );

  return (
    <div className="flex flex-row w-full p-4 my-4 items-center justify-center">
      <div className="flex w-2/3 h-fill items-center justify-center">
        <div className="flex w-1/6">
          {onBackPress && (
            <button className="" onClick={onBackPress}>
              <Image src={BackDark} alt="back icon" />
            </button>
          )}
        </div>
        <div className="flex w-5/6">
          <div className="flex-1 flex flex-row items-center justify-evenly">
            {steps.map((step, index) => {
              const pressAbleClass = clsx(
                'w-4 h-4 rounded-full border justify-center items-center border-black border-[#ddd]',
                { '!border-primary bg-primary ': index < currentStep },
                { '!border-primary': index === currentStep },
              );
              return (
                <div
                  key={index}
                  className={`flex-1 flex flex-row ${index === steps.length - 1 ? 'justify-start' : 'justify-center'} items-center`}
                >
                  <button className={pressAbleClass}></button>
                  {index < steps.length - 1 && (
                    <div
                      className={`h-px flex-1 mx-[10px] ${
                        index < currentStep ? 'bg-primary' : 'bg-[#ddd]'
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
export default SteppedAppBar;
