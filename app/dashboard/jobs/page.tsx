/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useDebounce } from '@/app/lib/hooks/debounce';
import { getJobsForAdmin } from '@/app/lib/utils/api/admin/jobs';
import CustomTextField from '@/app/ui/components/atoms/CustomTextField';
import Dropdown from '@/app/ui/components/atoms/Dropdown';
import Loading from '@/app/ui/components/molecules/Loading';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
export default function Page() {
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('pending');
  const [pageNumber, setPageNumber] = useState(1);
  const [pageNumberInput, setPageNumberInput] = useState(pageNumber);
  const [metadata, setMetadata] = useState<any>({});
  const options = [
    'active',
    'inactive',
    'suspended',
    'pending',
    'fulfilled',
    'complete',
  ];
  const router = useRouter();

  const [debouncedGetJobs] = useDebounce((value: string) => {
    getJobs(value);
  }, 500);

  const getJobs = async (value: string) => {
    setIsLoading(true);
    try {
      const response = await getJobsForAdmin(value, status, pageNumber);

      if (response.status === 'success' && response.data) {
        setJobs(response.data[0].jobs);
        setMetadata(response.data[0].metadata[0]);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    debouncedGetJobs(search);
  }, [search, status, pageNumber]);

  useEffect(() => {
    setPageNumberInput(pageNumber);
  }, [pageNumber]);

  const handleFilter = (value: string) => {
    setStatus(value);
  };
  const handlePageChange = (page: number) => {
    setPageNumber(page);
    setIsLoading(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPageNumberInput(Number(e.target.value));
  };

  const handleInputBlur = () => {
    const pageNum = parseInt(String(pageNumberInput));
    if (pageNum > 0 && pageNum <= metadata?.totalPages) {
      handlePageChange(Number(pageNum));
    } else {
      setPageNumberInput(pageNumber);
    }
  };

  const handlePrevPage = () => {
    if (pageNumber > 1) {
      handlePageChange(pageNumber - 1);
    }
  };

  const handleNextPage = () => {
    if (pageNumber < metadata?.totalPages) {
      handlePageChange(pageNumber + 1);
    }
  };

  useEffect(() => {
    getJobs(search);
  }, []);

  return (
    <div className="flex w-full flex-col bg-[#f5f5f5] p-4 h-full justify-center items-center px-[10%]">
      {isLoading ? (
        <div className="flex w-[80vw] h-[80vh] items-center justify-center">
          <Loading />
        </div>
      ) : (
        <>
          <div className="flex w-full h-20 items-center px-5">
            <h2 className="text-2xl font-bold font-poppins">Jobs</h2>
          </div>

          <div className="flex w-full items-centers my-2 px-4">
            <div className="flex rounded-xl bg-white w-full p-4 justify-between">
              <div className="flex w-[38%] h-full items-center">
                <CustomTextField
                  onChange={(val: any) => setSearch(val)}
                  value={search}
                  placeHolder="Search by Job Title / Description / Skills / Location"
                  error={''}
                />
              </div>

              <div className="flex w-[20%] h-full items-center">
                <Dropdown
                  label="Choose Status"
                  onSelected={handleFilter}
                  options={options}
                  selectedOption={status}
                  error={''}
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col w-full items-centers my-2 px-4">
            <div className="flex bg-white rounded-lg flex-col w-full text-[#AAADB1] text-sm font-poppins">
              <div className="flex w-full h-12 px-4 items-center ">
                <span className="w-[4%]">S.no</span>
                <span className="w-[5%]">Profile</span>
                <span className="w-[26%]">Job Title</span>
                <span className="w-[15%]">Start Date</span>
                <span className="w-[15%]">End Date</span>
                <span className="w-[10%]">Start Time</span>
                <span className="w-[10%]">End Time</span>
                <span className="w-[10%]">Candidates</span>
                <span className="w-[5%]">Status</span>
              </div>

              {jobs &&
                jobs.map((job: any, index: number) => (
                  <div
                    key={job._id}
                    className="flex w-full h-12 border-t border-[#EBEDF1] px-4 items-center text-[#505357] font-semibold"
                    onClick={() => {
                      router.push(`/dashboard/jobs/${job._id}`);
                    }}
                  >
                    <span className="w-[4%]">
                      {(pageNumber - 1) * (metadata?.limit || 10) + index + 1}
                    </span>
                    <div className="w-[5%]">
                      <div className="w-8 h-8 rounded-full bg-[#FFC533] flex items-center justify-center">
                        {job?.company?.companyLogo ? (
                          <Image
                            src={
                              'https://the-gig-search-bucket.s3.eu-west-2.amazonaws.com/' +
                              job?.company?.companyLogo
                            }
                            alt={job?.company?.companyName}
                            className="w-full h-full rounded-full object-cover"
                            width={32}
                            height={32}
                          />
                        ) : (
                          <span className="text-sm text-gray-600 uppercase">
                            {`${job?.company?.companyName?.split(' ')[0]?.[0] || ''} ${job?.company?.companyName?.split(' ')[1]?.[0] || ''}`}
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="w-[26%]">{job?.title}</span>
                    <span className="w-[15%]">
                      {new Date(job?.startDate).toDateString()}
                    </span>
                    <span className="w-[15%]">
                      {new Date(job?.endDate).toDateString()}
                    </span>

                    <span className="w-[10%]">{job?.startTime}</span>
                    <span className="w-[10%]">{job?.endTime}</span>
                    <span className="w-[10%] capitalize">
                      {job?.candidatesCount} ({job?.repeat})
                    </span>
                    <span className="w-[5%] capitalize">{job?.status}</span>
                  </div>
                ))}
            </div>
            <div className="flex items-center justify-between my-2 px-4 py-2 bg-white rounded-lg">
              <div className="w-1/2 flex h-full items-center">
                <span className="text-sm text-[#505357]">
                  Total Entries: {metadata?.totalJobs}
                </span>
              </div>
              <div className="w-1/4 flex h-full justify-between items-center text-sm text-[#505357]">
                <div>
                  <button
                    onClick={handlePrevPage}
                    className="px-4 py-2 rounded-lg bg-gray-100"
                  >
                    Prev
                  </button>
                </div>
                <div>
                  Page{' '}
                  <input
                    type="number"
                    value={pageNumberInput}
                    onChange={handleInputChange}
                    onBlur={handleInputBlur}
                    className="px-2 py-1 border border-gray-300 rounded w-16 text-center"
                  />{' '}
                  of {metadata?.totalPages}
                </div>
                <div>
                  <button
                    onClick={handleNextPage}
                    className="px-4 py-2 rounded bg-gray-100"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
