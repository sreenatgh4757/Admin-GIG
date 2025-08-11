/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect } from 'react';
import BarChart from '../ui/components/organisms/BarChart';

export default function Page() {
  useEffect(() => {
    const element = document.querySelector('.calendar-scroll');
    const handleWheel = (e: WheelEvent) => {
      // Only prevent default if user is hovering over the calendar
      if (element?.contains(e.target as Node)) {
        e.preventDefault();
        element.scrollLeft += e.deltaY;
      }
    };

    // Add the wheel event listener to the window/document to catch all wheel events
    document.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      document.removeEventListener('wheel', handleWheel);
    };
  }, []);

  const Card = ({ heading, count }: any) => (
    <div className="flex flex-col px-4 h-36 justify-center bg-white rounded-md w-[24%] gap-2">
      <div className="flex">
        <h4 className="text-2xl font-poppins font-bold text-[#505357]">
          {heading}
        </h4>
      </div>
      <div className="flex">
        <h2 className="text-6xl font-poppins font-bold text-[#FFC533]">
          {count}
        </h2>
      </div>
    </div>
  );

  return (
    <div className="flex w-full flex-col bg-[#f5f5f5] p-4 h-full justify-center items-center px-[10%]">
      <div className="flex w-full h-20 items-center px-5">
        <h2 className="text-2xl font-bold font-poppins">Dashboard</h2>
      </div>
      <div className="flex w-full items-centers justify-between my-2">
        <Card
          heading="Total Clients"
          count={265}
          subHeading="134 partnered clients are Verified and Trusted by The GIG Search Team."
        />

        <Card
          heading="Total Users"
          count={1536}
          subHeading="1250 Students & Users have been verified and are satisfied with the Part-time Job 
they did."
        />
        <Card
          heading="Job Approvals"
          count={125}
          subHeading="120 Jobs have been approved in the last week."
        />
        <Card
          heading="User Applications"
          count={524}
          subHeading="640 Applications have been verified in the last week."
        />
      </div>

      <div className="flex w-full items-center justify-between my-4 gap-6">
        <div className="flex flex-col w-2/3 p-4 bg-white rounded-lg">
          <div className="flex flex-col w-full p-2">
            <h4 className="text-2xl font-poppins font-bold text-[#505357]">
              Wages
            </h4>
            <span className="text-sm text-[#505357]">
              The total wages paid to all users in the last 10 days.
            </span>
          </div>
          <BarChart
            data={[85, 142, 67, 198, 123, 156, 94, 175, 45, 167]}
            type="wages"
            dates={['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']}
          />
        </div>
        <div className="flex flex-col w-1/3 p-4 bg-white rounded-lg">
          <div className="flex flex-col w-full p-2">
            <h4 className="text-2xl font-poppins font-bold text-[#505357]">
              Wages
            </h4>
            <span className="text-sm text-[#505357]">
              The total wages paid to all users in the last 10 days.
            </span>
          </div>
          <BarChart
            data={[85, 142, 67, 198, 123, 156, 94, 175, 45, 167]}
            type="wages"
            dates={['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']}
          />
        </div>
      </div>
    </div>
  );
}
