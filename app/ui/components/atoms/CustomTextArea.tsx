import clsx from 'clsx';
import React from 'react';

interface CustomTextAreaProps {
  value?: string;
  onChange: (value: string) => void;
  onEyeClick?: () => void;
  placeHolder?: string;
  type?: React.HTMLInputTypeAttribute | undefined;
  showPasswordIcon?: boolean;
  rows?: number;
  error?: string | null;
  title?: string;
}

const CustomTextArea: React.FC<CustomTextAreaProps> = ({
  value,
  onChange,
  placeHolder,
  rows,
  error,
  title,
}) => {
  return (
    <div className="relative flex flex-col w-full">
      {title && <p className=" text-black text-sm pb-2 font-normal">{title}</p>}
      <textarea
        className={clsx(
          'p-3 border rounded-[9px] focus:border-orange text-sm font-light',
          { 'border-[#ED4F32]': error },
          { 'border-[#A2A2A6]': !error },
        )}
        placeholder={placeHolder}
        value={value}
        onChange={(value) => onChange(value.target.value)}
        rows={rows}
      />
      {error && <p className="text-[#ED4F32] text-xs"> {error}</p>}
    </div>
  );
};

export default CustomTextArea;
