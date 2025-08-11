interface CustomConfirmationAlertProps {
  title: string;
  subtitle?: string;
  onYesTap: () => void;
  onNoTap: () => void;
}

const CustomConfirmationAlert: React.FC<CustomConfirmationAlertProps> = ({
  title,
  subtitle,
  onYesTap,
  onNoTap,
}) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="flex flex-col bg-white rounded-lg p-4 sm:p-6 md:p-8 w-[90%] md:w-[60%] lg:w-[40%] xl:w-[35%] max-w-lg relative">
        <div className="w-full px-2">
          <span className="text-black text-base sm:text-lg font-semibold my-2">
            {title}
          </span>
        </div>
        {subtitle && (
          <div className="w-full p-2">
            <span className="text-[#555] text-xs sm:text-sm">{subtitle}</span>
          </div>
        )}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-4 items-center justify-between w-full px-2">
          <div
            onClick={onNoTap}
            className="flex border rounded-lg w-full sm:w-[48%] h-10 items-center justify-center"
          >
            <span className="text-black text-[14px] sm:text-[16px] font-medium">
              No
            </span>
          </div>
          <div
            onClick={onYesTap}
            className="flex border rounded-lg w-full sm:w-[48%] h-10 items-center justify-center bg-black"
          >
            <span className="text-white text-[14px] sm:text-[16px] font-medium">
              Yes
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomConfirmationAlert;
