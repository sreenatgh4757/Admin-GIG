import { ArrowDownDark } from '@/public/assets';
import clsx from 'clsx';
import Image from 'next/image';
import { useState } from 'react';

// Dropdown component
interface DropdownProps {
  options: string[];
  selectedOption: string;
  label: string;
  title?: string;
  fixed?: boolean;
  isShort?: boolean;
  error?: string | null;
  enableNestedScroll?: boolean;
  onSelected: (value: string, index: number) => void;
}

const Dropdown: React.FC<DropdownProps> = ({
  options,
  selectedOption,
  label,
  title,
  isShort,
  fixed,
  error,
  onSelected,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleOptionSelect = (option: string, index: number) => {
    setIsOpen(false);
    onSelected(option, index);
  };

  const viewClass = clsx(
    'relative border border-[#A2A2A6] rounded-xl h-12 w-full flex flex-row px-2 items-center justify-between',
    {
      'border-[#ED4F32]': error,
    },
    {
      'border-[#e9e9e9]': isShort,
    },
  );

  const scrollClass = clsx(
    'absolute z-10 flex flex-col w-full mt-2 bg-white border border-[#A2A2A6] rounded-xl shadow-md',
    { 'h-[100px]': fixed },
    { 'border-[#e9e9e9]': isShort },
  );

  return (
    <div className="relative w-full">
      {title && <p className=" text-black text-sm pb-2 font-normal">{title}</p>}
      <div className="flex flex-col w-full">
        <button onClick={toggleDropdown}>
          <div className={viewClass}>
            <p
              className={
                selectedOption
                  ? 'text-black capitalize text-sm font-normal'
                  : 'text-[#555] capitalize text-sm font-light'
              }
            >
              {selectedOption || label}
            </p>
            <Image src={ArrowDownDark} alt="arrow down" />
          </div>
        </button>
        {error && <p className="text-[#ED4F32] text-xs"> {error}</p>}
      </div>

      {isOpen && (
        <div className={scrollClass}>
          {options.map((option) => (
            <div
              className="flex flex-col w-full h-10 p-2 justify-center text-sm font-normal"
              onClick={() => {
                const index = options.indexOf(option);
                handleOptionSelect(option, index);
              }}
              key={option}
            >
              <p className="text-black capitalize">{option}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dropdown;
