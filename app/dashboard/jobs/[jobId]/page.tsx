'use client';

import { ButtonType } from '@/app/lib/definitions';
import { getJobDetails, updateJobStatus } from '@/app/lib/utils/api/admin/jobs';
import CustomButton from '@/app/ui/components/atoms/CustomButton';
import Loading from '@/app/ui/components/molecules/Loading';
import {
  ArrowLeftDark,
  ClockDark,
  ClockLight,
  LocationDark,
} from '@/public/assets';
import clsx from 'clsx';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function JobDetailsPage() {
  const { jobId } = useParams();
  const [isLoading, setIsLoading] = useState(false);
  const [job, setJob] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    jobDetails(jobId as string);
  }, []);

  const jobDetails = async (jobId: string) => {
    setIsLoading(true);
    try {
      const response = await getJobDetails(jobId as string);
      setJob(response.job);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateStatus = async (status: string) => {
    setIsLoading(true);
    try {
      const response = await updateJobStatus(jobId as string, status);

      if (response.status === 'success' && response.data) {
        await jobDetails(jobId as string);
      }
      if (response) {
        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);
      // @ts-ignore
      console.log(error?.response?.data);
    }
  };

  return (
    <div className="flex w-full flex-col bg-[#f5f5f5] p-4 h-full justify-center items-center px-[10%]">
      {isLoading ? (
        <div className="flex w-[80vw] h-[80vh] items-center justify-center">
          <Loading />
        </div>
      ) : (
        <div className="flex flex-col w-full h-full px-4 gap-4">
          <div className="flex w-full h-20 items-center">
            <Image
              src={ArrowLeftDark}
              alt="back"
              width={20}
              height={20}
              className="cursor-pointer"
              onClick={() => {
                router.push('/dashboard/jobs');
              }}
            />
            <h2 className="text-2xl font-bold ml-2">Job Details</h2>
          </div>
          <div className="flex w-full h-full items-center ">
            <Header job={job} updateStatus={updateStatus} />
          </div>
          <div className="flex flex-row w-full gap-4 mb-4">
            <div className="flex flex-col w-1/2 gap-4">
              {/* skills */}
              {job?.skillsRequired && job?.skillsRequired?.length > 0 && (
                <div className="flex w-full bg-white rounded-xl shadow-sm flex-col gap-2 p-4">
                  <h1 className="text-lg sm:text-xl font-bold">
                    Skills Required:
                  </h1>
                  <div className="flex flex-row flex-wrap gap-2">
                    {job?.skillsRequired?.map((skill: any) => (
                      <div
                        className="flex items-center justify-center rounded-xl bg-primary text-white p-1.5 sm:p-2 px-3 sm:px-4 shadow-md"
                        key={skill.title}
                      >
                        <p className="text-xs sm:text-sm">{skill.title}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {/* company description */}
              {job?.jobDescription && (
                <div className="flex w-full bg-white rounded-xl shadow-sm flex-col gap-2 p-4">
                  <h1 className="text-lg sm:text-xl font-bold">
                    Job Description:
                  </h1>
                  <div className="flex flex-col gap-2">
                    <p className="text-sm text-gray-700 whitespace-pre-wrap">
                      {job.jobDescription}
                    </p>
                  </div>
                </div>
              )}
            </div>
            <div className="flex flex-col w-1/2 gap-4">
              {/* estimated expenses */}
              <div className="flex w-full bg-white rounded-xl shadow-sm flex-col gap-2 p-4">
                <h1 className="text-lg sm:text-xl font-bold">
                  Estimated Expenses:
                </h1>
                <div className="flex flex-col gap-2">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex flex-col">
                      <span className="font-semibold text-sm">
                        Per Hour Cost:
                      </span>
                      <span className="text-sm">
                        £{job?.perHourCost?.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-semibold text-sm">Total Cost:</span>
                      <span className="text-sm">
                        £{job?.totalCost?.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              {/* work addresses */}
              <div className="flex w-full bg-white rounded-xl shadow-sm flex-col gap-2 p-4">
                <h1 className="text-lg sm:text-xl font-bold">Job Venue:</h1>
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-2 border-b last:border-b-0 pb-4 last:pb-0">
                    <h3 className="font-semibold">Address</h3>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex flex-col col-span-2">
                        <span className="text-sm">
                          {[
                            job?.address?.addressLine1,
                            job?.address?.addressLine2,
                            job?.address?.addressLine3,
                            job?.address?.postTown,
                            job?.address?.county,
                            job?.address?.postCode,
                            job?.address?.country,
                          ]
                            .filter(Boolean)
                            .join(', ')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* shifts schedule */}
              {job?.divisions && job?.divisions?.length > 0 && (
                <div className="flex w-full bg-white rounded-xl shadow-sm flex-col gap-2 p-4">
                  <h1 className="text-lg sm:text-xl font-bold pl-3">
                    Shifts Schedule:
                  </h1>

                  <div className="flex flex-col gap-2 md:px-2">
                    {job?.divisions?.map((division: any) => (
                      <JobShift
                        division={division}
                        key={division.id}
                        candidatesCount={job?.candidatesCount}
                        shiftsToCancel={[]}
                        setShiftsToCancel={() => {}}
                        selectionActive={false}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const Header = ({ job, updateStatus }: { job: any; updateStatus: any }) => {
  const formatAddress = (address: any) => {
    if (!address) return '';

    const addressParts = [
      address.addressLine1,
      address.addressLine2,
      address.city,
      address.postTown,
      address.postCode,
      address.county,
      address.country,
    ].filter(Boolean); // This removes any null, undefined, or empty values

    return addressParts.join(', ');
  };

  const handleEmail = () => {
    const email = job?.email;
    const subject = `Regarding your job application`;
    const body = `Dear ${job?.name},\n\nI am reaching out to you regarding your job application for ${job?.title} at ${job?.company?.companyName}.\n\nSincerely,\n\nSupport\nTeam Gig Search`;

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="flex flex-col sm:flex-row w-full min-h-28 items-center p-2 sm:p-4 bg-white rounded-xl shadow-sm">
      <div className="flex w-full md:w-[12%] xl:w-[10%] justify-center mb-4 sm:mb-0">
        <div className="w-20 h-20 md:w-24 md:h-24 xl:w-28 xl:h-28 rounded-full bg-primary flex items-center justify-center overflow-hidden">
          {job?.company?.companyLogo ? (
            <Image
              src={
                'https://the-gig-search-bucket.s3.eu-west-2.amazonaws.com/' +
                job?.company?.companyLogo
              }
              alt="job"
              className="w-full h-full object-cover"
              width={100}
              height={100}
            />
          ) : (
            <span className="text-4xl text-gray-600 uppercase font-bold">
              {`${job?.company?.companyName?.[0] || ''}${job?.company?.companyName?.[0] || ''}`}
            </span>
          )}
        </div>
      </div>
      <div className="flex flex-col sm:flex-row w-full sm:w-[88%] xl:w-[90%] items-center gap-2 sm:gap-4 md:pl-4 justify-center h-full">
        <div className="flex flex-col flex-1 items-center sm:items-start text-center sm:text-left h-full justify-center">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">
            {job?.title}
          </h2>
          <h2 className="font-light text-xs text-[#555] px-1 my-1">
            {job?.company?.companyName} | {job?.brandName}
          </h2>

          <div className="flex flex-row items-center my-2 gap-2">
            <Image src={LocationDark} alt="location" width={16} height={16} />
            <h2 className="font-light text-sm md:text-md">
              {formatAddress(job?.company?.companyAddress)}
            </h2>
          </div>
        </div>
        <div className="flex flex-col gap-2 w-52">
          {job?.status !== 'pending' && (
            <div className="flex flex-col items-center justify-between gap-2 h-full w-32 self-end">
              <h2 className="font-semibold text-green-800 capitalize my-2">
                {job?.status}
              </h2>
              <CustomButton
                buttonType={ButtonType.NoOutline}
                title="Email User"
                onClick={handleEmail}
              />
            </div>
          )}
          {job?.status === 'pending' && (
            <>
              <CustomButton
                buttonType={ButtonType.PrimaryOrange}
                title="Approve"
                onClick={() => {
                  updateStatus('active');
                }}
              />
              <CustomButton
                buttonType={ButtonType.Primary}
                title="Reject"
                onClick={() => {
                  updateStatus('rejected');
                }}
              />
              <CustomButton
                buttonType={ButtonType.NoOutline}
                title="Email User"
                onClick={handleEmail}
              />
            </>
          )}
          {job?.status === 'rejected' && (
            <>
              <CustomButton
                buttonType={ButtonType.PrimaryOrange}
                title="Approve"
                onClick={() => {
                  updateStatus('active');
                }}
              />
              <CustomButton
                buttonType={ButtonType.NoOutline}
                title="Email User"
                onClick={handleEmail}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const JobShift = ({
  division,
  candidatesCount,
  shiftsToCancel,
  setShiftsToCancel,
  selectionActive,
}: {
  division: any;
  candidatesCount: number;
  shiftsToCancel: any;
  setShiftsToCancel: any;
  selectionActive: boolean;
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <div
        key={division.id}
        className={`flex flex-row rounded-xl w-full h-14 p-4 justify-between items-center shadow-md ${clsx(
          selectionActive && shiftsToCancel.includes(division._id)
            ? '!bg-gray-500'
            : '',
          !selectionActive && division.status === 'closed'
            ? 'bg-[#F5F5F5]'
            : 'bg-primary text-white',
          division.status === 'cancellationRequested' && '!bg-[#aaa]',
        )}`}
        onClick={() => {
          if (selectionActive) {
            if (shiftsToCancel.includes(division._id)) {
              setShiftsToCancel(
                shiftsToCancel.filter((id: any) => id !== division._id),
              );
            } else {
              if (division.status === 'cancellationRequested') {
                alert('Shifts cancellation request already present');
              } else {
                setShiftsToCancel([...shiftsToCancel, division._id]);
              }
            }
          } else {
            if (division.candidates.length > 0) {
              setExpanded((prev) => !prev);
            }
          }
        }}
      >
        <h1 className="text-sm font-semibold w-[20%] ">
          {new Date(division.date).toDateString()}
        </h1>
        <div className="bg-[#ddd] w-[2px] h-6 mx-4"></div>
        <div className="flex flex-col w-[20%] items-center">
          <span className="text-xs font-normal">Start Time</span>
          <span className="text-sm font-semibold">{division.startTime}</span>
        </div>
        <div className="flex flex-col w-[10%] items-center">
          {division.status === 'closed' && !selectionActive ? (
            <Image src={ClockDark} alt="icon" className="w-6 h-6" />
          ) : (
            <Image src={ClockLight} alt="icon" className="w-6 h-6" />
          )}
        </div>
        <div className="flex flex-col w-[20%] items-center">
          <span className="text-xs font-normal">End Time</span>
          <span className="text-sm font-semibold">{division.endTime}</span>
        </div>
        <div className="flex h-8 w-8 items-center justify-center bg-white border border-primary rounded-full text-center">
          <span className="text-sm font-semibold text-black text-center">
            {`${division?.candidates?.length ? division?.candidates?.length : 0}/${candidatesCount}`}
          </span>
        </div>
      </div>
      {expanded && (
        <div className="flex flex-col w-full border rounded-xl p-4 gap-2">
          {division?.candidates?.map((candidate: any) => (
            <div
              className="flex flex-row w-full h-14 p-4 justify-between items-center border rounded-lg"
              key={candidate.id}
            >
              <div className="flex w-2/3 items-center gap-2">
                <div className="flex w-8 h-8 rounded-full bg-primary mx-1 items-center justify-center overflow-hidden">
                  {candidate?.userDetails?.profilePicture ? (
                    <Image
                      src={
                        'https://the-gig-search-bucket.s3.eu-west-2.amazonaws.com/' +
                        candidate?.userDetails?.profilePicture
                      }
                      alt="candidate"
                      width={100}
                      height={100}
                    />
                  ) : (
                    <div className="flex bg-[#ffd] rounded-full w-8 h-8 items-center justify-center">
                      <span className="font-bold text-sm text-black">{`${candidate?.userDetails?.firstName.charAt(
                        0,
                      )}${candidate?.userDetails?.lastName.charAt(0)}`}</span>
                    </div>
                  )}
                </div>
                <span className="text-sm text-[#555] font-semibold">
                  {candidate?.userDetails?.firstName}{' '}
                  {candidate?.userDetails?.lastName}
                </span>
              </div>
              <div className="flex flex-row w-full items-center justify-end">
                <span className="text-sm text-[#555]">
                  {candidate?.userDetails?.email}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
};
