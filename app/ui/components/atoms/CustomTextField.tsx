/* eslint-disable @typescript-eslint/no-explicit-any */
import { PasswordHideDark, PasswordShowDark } from '@/public/assets';
import clsx from 'clsx';
import Image from 'next/image';
import React, { useState } from 'react';

interface CustomTextFieldProps {
  id?: string; //TODO: remove this ?
  name?: string;
  icon?: any | React.ReactElement;
  secondaryIcon?: any | React.ReactElement;
  value?: string;
  onChange: (value: string | FileList | undefined) => void;
  onEyeClick?: () => void;
  placeHolder?: string;
  type?: React.HTMLInputTypeAttribute | undefined;
  showPasswordIcon?: boolean;
  title?: string;
  readonly?: boolean;
  multipleInRow?: boolean;
  multipleSelect?: boolean;
  error?: string | null;
  large?: boolean;
  isEditable?: boolean;
}

const CustomTextField: React.FC<CustomTextFieldProps> = ({
  name,
  icon,
  secondaryIcon,
  value,
  onChange,
  placeHolder,
  type,
  title,
  multipleSelect,
  multipleInRow,
  error,
  large,
  isEditable,
}) => {
  const [secureTextEntry, setSecureTextEntry] = useState(true);
  const IconCopy = icon;
  // const SecondaryIcon = secondaryIcon;
  const viewClass = clsx(
    'flex border border-[#A2A2A6] bg-white rounded-xl items-center h-12',
    {
      '!border-[#ED4F32]': error,
      'h-28 pb-2': large,
    },
  );

  const outerViewClass = clsx('flex flex-col w-full h-18', {
    'flex-1 mr-[13px]': multipleInRow ?? false,
    'mb-11': error,
    'h-32 pb-2': large,
    // 'h-28': tooltipVisible,
  });

  const inputClass = clsx(
    'flex-1 px-4 py-2 text-black h-full rounded-xl w-full font-light focus:outline-none text-sm',
    {
      '!text-[#747980]': isEditable === false,
      'p-3': large,
    },
  );

  return (
    <div className={outerViewClass}>
      {title && (
        <p className="text-background pb-1 font-normal text-sm">{title}</p>
      )}
      <div className={viewClass}>
        {icon && !large && <Image className="ml-3" src={IconCopy} alt="icon" />}
        <input
          className={inputClass}
          type={
            (name === 'password' ||
              name === 'confirmPassword' ||
              name === 'newPassword') &&
            secureTextEntry
              ? 'password'
              : 'text'
          }
          placeholder={placeHolder}
          value={value}
          onChange={(value) => {
            if (type === 'file' && value.target.files) {
              onChange(value.target.files);
            } else {
              onChange(value.target.value);
            }
          }}
          disabled={isEditable === false}
          multiple={multipleSelect}
        />

        {(name === 'password' ||
          name === 'confirmPassword' ||
          name === 'newPassword') && (
          <button onClick={() => setSecureTextEntry((prevState) => !prevState)}>
            <Image
              className="mr-3"
              src={!secureTextEntry ? PasswordHideDark : PasswordShowDark}
              alt="Show/Hide"
            />
          </button>
        )}
        {secondaryIcon && (
          <button
            onClick={() => {
              // onEyeClick && onEyeClick();
            }}
          >
            <Image
              className="right-2 top-[30%] self-center absolute"
              src={secondaryIcon}
              alt="Show/Hide"
            />
          </button>
        )}
      </div>
      {error && <p className="text-[#ED4F32] text-xs mt-1"> {error}</p>}
    </div>
  );
};

export default CustomTextField;
