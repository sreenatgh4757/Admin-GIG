import { ButtonType } from '@/app/lib/definitions';
import clsx from 'clsx';
import Image, { StaticImageData } from 'next/image';
import React from 'react';
import LoadingSpinner from './LoadingSpinner';

interface CustomButtonProps {
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  title: string | React.ReactNode;
  icon?: StaticImageData;
  buttonType: ButtonType;
  disabled?: boolean;
  isLoading?: boolean;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  type,
  onClick,
  title,
  icon,
  buttonType,
  disabled,
  isLoading,
}) => {
  return (
    <button
      type={type}
      onClick={onClick && onClick}
      className="flex w-full cursor-pointer"
      disabled={disabled}
    >
      <div
        className={clsx(
          'px-2 py-3 items-center flex flex-row justify-center rounded-xl h-10 w-full',
          { 'border-black border bg-black ': buttonType == ButtonType.Primary },
          { 'bg-primary': buttonType == ButtonType.PrimaryOrange },
          { 'bg-[#FFC533]': buttonType == ButtonType.PrimaryYellow },
          {
            'border-black border bg-black w-[300px] ':
              buttonType == ButtonType.PrimaryExpanded,
          },
          {
            'border-none ': buttonType == ButtonType.NoOutline,
          },
          {
            'bg-[#F8FAFC] border-black border ':
              buttonType == ButtonType.Secondary,
          },
          {
            'bg-[#FF4800]': buttonType == ButtonType.Danger,
          },
          {
            'opacity-80': disabled,
          },
        )}
      >
        {icon && !isLoading && (
          <Image
            className="m-1 mx-2"
            height={25}
            width={25}
            src={icon}
            alt="button icon"
          />
        )}
        <p
          className={clsx(
            'font-light text-sm',
            {
              'text-white':
                buttonType == ButtonType.Primary ||
                buttonType == ButtonType.PrimaryOrange,
            },
            { 'text-white': buttonType == ButtonType.PrimaryExpanded },
          )}
        >
          {isLoading ? <LoadingSpinner /> : title}
        </p>
      </div>
    </button>
  );
};

export default CustomButton;
