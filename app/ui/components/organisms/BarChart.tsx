import React from 'react';

const CustomBarChart: React.FC<{
  data: number[];
  type: 'hours' | 'wages';
  dates: string[];
  maxValue?: number; // optional max value
}> = ({ data, type, maxValue, dates }) => {
  const defaultMax = Math.max(...data) * 1.25;
  const max = maxValue || defaultMax;
  const scaleSteps = 7;
  const stepSize = max / (scaleSteps - 1);

  const getScaleLabel = (value: number) => {
    return type === 'hours' ? `${value}h` : `£${value}`;
  };

  return (
    <div className="flex flex-col w-full h-full">
      <div className="h-[380px] w-full my-4 bg-white rounded-lg p-4 pt-8">
        <div className="flex h-full">
          {/* Scale labels */}
          <div className="flex flex-col justify-between pr-2">
            {[...Array(scaleSteps)].map((_, i) => (
              <span key={i} className="text-xs font-semibold">
                {getScaleLabel(
                  Number((stepSize * (scaleSteps - 1 - i)).toFixed(0)),
                )}
              </span>
            ))}
          </div>

          {/* Bar chart */}
          <div className="flex flex-1 h-full items-end">
            {data.map((value, index) => (
              <div key={index} className="flex flex-1 flex-col items-center">
                <div
                  style={{
                    height: `${(value / max) * (380 - 40)}px`,
                  }}
                  className="w-[70%] bg-[#F6A961] rounded-[5px]"
                />
                <span className="mt-1.5 text-xs font-semibold">
                  {dates[index]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomBarChart;
