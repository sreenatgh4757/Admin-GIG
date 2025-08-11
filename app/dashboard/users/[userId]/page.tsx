'use client';

import { ButtonType } from '@/app/lib/definitions';
import {
  getUserDetails,
  updateUserStatus,
} from '@/app/lib/utils/api/admin/users';
import CustomButton from '@/app/ui/components/atoms/CustomButton';
import CustomStarRating from '@/app/ui/components/atoms/CustomStarRating';
import Loading from '@/app/ui/components/molecules/Loading';
import { ArrowLeftDark, LocationDark } from '@/public/assets';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function UserDetailsPage() {
  const { userId } = useParams();
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    userDetails(userId as string);
  }, []);

  const userDetails = async (userId: string) => {
    setIsLoading(true);
    try {
      const response = await getUserDetails(userId);
      setUser(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateStatus = async (status: string) => {
    setIsLoading(true);
    try {
      const response = await updateUserStatus(userId as string, status);

      if (response.status === 'success' && response.data) {
        setUser(response.data);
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
  console.log(user);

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
                router.push('/dashboard/users');
              }}
            />
            <h2 className="text-2xl font-bold ml-2">User Details</h2>
          </div>
          <div className="flex w-full h-full items-center ">
            <Header user={user} updateStatus={updateStatus} />
          </div>
          <div className="flex flex-row w-full gap-4 mb-4">
            <div className="flex flex-col w-1/2 gap-4">
              {/* skills */}
              {user?.skills && user?.skills?.length > 0 && (
                <div className="flex w-full bg-white rounded-xl shadow-sm flex-col gap-2 p-4">
                  <h1 className="text-lg sm:text-xl font-bold">Skills:</h1>
                  <div className="flex flex-row flex-wrap gap-2">
                    {user?.skills?.map((skill: any) => (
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
              {/* work experience */}
              {user?.workExperience && (
                <div className="flex w-full bg-white rounded-xl shadow-sm flex-col gap-2 p-4">
                  <h1 className="text-lg sm:text-xl font-bold">
                    Work Experience:
                  </h1>
                  <div className="flex flex-col gap-2">
                    {user?.workExperience && (
                      <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">Title:</span>
                          <span className="text-sm">
                            {user.workExperience.title}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            Experience:
                          </span>
                          <span className="text-sm">
                            {user.workExperience.years} years,{' '}
                            {user.workExperience.months} months
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
              {/* payroll details */}
              {user?.payrollDetails && (
                <div className="flex w-full bg-white rounded-xl shadow-sm flex-col gap-2 p-4">
                  <h1 className="text-lg sm:text-xl font-bold">
                    Payroll Details:
                  </h1>
                  <div className="flex flex-col gap-2">
                    {user?.payrollDetails && (
                      <>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="flex flex-col">
                            <span className="font-semibold text-sm">
                              Employee ID:
                            </span>
                            <span className="text-sm">
                              {user.payrollDetails.employeeId}
                            </span>
                          </div>
                          <div className="flex flex-col">
                            <span className="font-semibold text-sm">
                              Insurance Number:
                            </span>
                            <span className="text-sm">
                              {user.payrollDetails.insuranceNumber}
                            </span>
                          </div>
                          <div className="flex flex-col">
                            <span className="font-semibold text-sm">
                              Gender:
                            </span>
                            <span className="text-sm capitalize">
                              {user.payrollDetails.gender}
                            </span>
                          </div>
                          <div className="flex flex-col">
                            <span className="font-semibold text-sm">
                              Student Loan Plan:
                            </span>
                            <span className="text-sm capitalize">
                              {user.payrollDetails.studentLoanPlan}
                            </span>
                          </div>
                          <div className="flex flex-col">
                            <span className="font-semibold text-sm">
                              Veteran Status:
                            </span>
                            <span className="text-sm">
                              {user.payrollDetails.isVeteran ? 'Yes' : 'No'}
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-col mt-2">
                          <span className="font-semibold text-sm">
                            Address:
                          </span>
                          <span className="text-sm">
                            {user.payrollDetails.addressLine1}
                            {user.payrollDetails.addressLine2 &&
                              `, ${user.payrollDetails.addressLine2}`}
                            {user.payrollDetails.city &&
                              `, ${user.payrollDetails.city}`}
                            {user.payrollDetails.postCode &&
                              ` - ${user.payrollDetails.postCode}`}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}
              {/* bank details */}
              {user?.bankDetails && (
                <div className="flex w-full bg-white rounded-xl shadow-sm flex-col gap-2 p-4">
                  <h1 className="text-lg sm:text-xl font-bold">
                    Bank Details:
                  </h1>
                  <div className="flex flex-col gap-2">
                    {user?.bankDetails && (
                      <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            Account Holder:
                          </span>
                          <span className="text-sm">
                            {user.bankDetails.accountHolderName}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            Bank Name:
                          </span>
                          <span className="text-sm">
                            {user.bankDetails.bankName}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            Account Number:
                          </span>
                          <span className="text-sm">
                            {user.bankDetails.accountNumber}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            Sort Code:
                          </span>
                          <span className="text-sm">
                            {user.bankDetails.sortCode}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            Reference:
                          </span>
                          <span className="text-sm">
                            {user.bankDetails.reference}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
              {/* subscription details */}
              {user?.subscription && (
                <div className="flex w-full bg-white rounded-xl shadow-sm flex-col gap-2 p-4">
                  <h1 className="text-lg sm:text-xl font-bold">
                    Subscription Details:
                  </h1>
                  <div className="flex flex-col gap-2">
                    {user?.subscription && (
                      <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">Plan:</span>
                          <span className="text-sm">
                            {user.subscription.plan}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">Status:</span>
                          <span className="text-sm capitalize">
                            {user.subscription.status}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">Amount:</span>
                          <span className="text-sm">
                            £{user.subscription.amount}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            Billing Cycle:
                          </span>
                          <span className="text-sm capitalize">
                            {user.subscription.interval_unit}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            Billing Date:
                          </span>
                          <span className="text-sm">
                            {user.subscription.day_of_month}th of each month
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            Subscription ID:
                          </span>
                          <span className="text-sm">
                            {user.subscription.subscriptionId}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            Start Date:
                          </span>
                          <span className="text-sm">
                            {new Date(
                              user.subscription.start_date,
                            ).toLocaleDateString()}
                          </span>
                        </div>
                        {user.subscription.end_date && (
                          <div className="flex flex-col">
                            <span className="font-semibold text-sm">
                              End Date:
                            </span>
                            <span className="text-sm">
                              {new Date(
                                user.subscription.end_date,
                              ).toLocaleDateString()}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
            <div className="flex flex-col w-1/2 gap-4">
              {user?.status === 'approved' && (
                <>
                  <div className="flex flex-row w-full bg-white rounded-xl shadow-sm  gap-2 p-4 justify-between items-center">
                    <h1 className="text-lg sm:text-xl font-bold">Rating:</h1>
                    <CustomStarRating rating={user?.rating || 0} />
                  </div>
                  <div className="flex flex-row w-full bg-white rounded-xl shadow-sm  gap-2 p-4 justify-between items-center">
                    <h1 className="text-lg sm:text-xl font-bold">
                      Total Earning:
                    </h1>
                    <span className="text-sm">£{user?.totalEarning || 0}</span>
                  </div>
                </>
              )}
              {/* documents */}
              {user?.documents && user?.documents?.length > 0 && (
                <div className="flex w-full bg-white rounded-xl shadow-sm flex-col gap-2 p-4">
                  <h1 className="text-lg sm:text-xl font-bold">Documents:</h1>
                  <div className="flex flex-col gap-2">
                    {user?.documents?.map((doc: any) => (
                      <div
                        key={doc._id}
                        className="grid grid-cols-2 gap-2 border-b pb-2 last:border-b-0"
                      >
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            Document Type:
                          </span>
                          <span className="text-sm capitalize">
                            {doc.title}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            Date of Birth:
                          </span>
                          <span className="text-sm">
                            {new Date(doc.DOB).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            Citizenship:
                          </span>
                          <span className="text-sm capitalize">
                            {doc.citizen.replace('_', ' ')}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            Share Code:
                          </span>
                          <span className="text-sm">{doc.shareCode}</span>
                        </div>
                        <div className="flex flex-col col-span-2">
                          <span className="font-semibold text-sm">
                            Document:
                          </span>
                          <div className="flex flex-col gap-2">
                            {/* <span className="text-sm text-blue-600">
                            {doc.name}
                          </span> */}
                            {doc?.link ? (
                              <div className="flex flex-col gap-2 mt-2">
                                <div className="relative w-full h-[50vh] border rounded-lg overflow-hidden cursor-pointer">
                                  <Image
                                    src={`https://the-gig-search-bucket.s3.eu-west-2.amazonaws.com/${doc.link}`}
                                    alt={doc.title}
                                    fill
                                    className="object-contain"
                                    onClick={() =>
                                      window.open(
                                        `https://the-gig-search-bucket.s3.eu-west-2.amazonaws.com/${doc.link}`,
                                        '_blank',
                                      )
                                    }
                                  />
                                </div>
                                <a
                                  href={`https://the-gig-search-bucket.s3.eu-west-2.amazonaws.com/${doc.link}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-sm text-primary hover:underline self-end"
                                >
                                  Open in New Tab
                                </a>
                              </div>
                            ) : (
                              <span className="text-sm text-gray-600">
                                {doc.approvedAt
                                  ? `Document Approved on ${new Date(
                                      doc.approvedAt,
                                    ).toLocaleString()}`
                                  : 'Document Not Uploaded'}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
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

const Header = ({ user, updateStatus }: { user: any; updateStatus: any }) => {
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
    const email = user?.email;
    const subject = `Regarding your user Profile`;
    const body = `Dear ${user?.firstName},\n\nI am reaching out to ...\n\nSincerely,\n\nSupport\nTeam Gig Search`;

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="flex flex-col sm:flex-row w-full min-h-28 items-center p-2 sm:p-4 bg-white rounded-xl shadow-sm">
      <div className="flex w-full md:w-[12%] xl:w-[10%] justify-center mb-4 sm:mb-0">
        <div className="w-20 h-20 md:w-24 md:h-24 xl:w-28 xl:h-28 rounded-full bg-primary flex items-center justify-center overflow-hidden">
          {user?.profilePicture ? (
            <Image
              src={
                'https://the-gig-search-bucket.s3.eu-west-2.amazonaws.com/' +
                user?.profilePicture
              }
              alt="job"
              className="w-full h-full object-cover"
              width={100}
              height={100}
            />
          ) : (
            <span className="text-4xl text-gray-600 uppercase font-bold">
              {`${user?.firstName?.[0] || ''}${user?.lastName?.[0] || ''}`}
            </span>
          )}
        </div>
      </div>
      <div className="flex flex-col sm:flex-row w-full sm:w-[88%] xl:w-[90%] items-center sm:items-start gap-2 sm:gap-4 md:pl-4">
        <div className="flex flex-col flex-1 items-center sm:items-start text-center sm:text-left">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">
            {user?.firstName} {user?.lastName}
          </h2>
          <h2 className="font-light text-xs text-[#555] px-1">{user?.email}</h2>
          <div className="flex flex-row items-center my-2 gap-2">
            <Image src={LocationDark} alt="location" width={16} height={16} />
            <h2 className="font-light text-sm md:text-md">
              {formatAddress(user?.address)}
            </h2>
          </div>
        </div>
        <div className="flex flex-col gap-2 w-52">
          {user?.status !== 'pending' && (
            <div className="flex flex-col items-center justify-between gap-2 h-full w-32 self-end">
              <h2 className="font-semibold text-green-800 capitalize my-2">
                {user?.status}
              </h2>
              <CustomButton
                buttonType={ButtonType.NoOutline}
                title="Email User"
                onClick={handleEmail}
              />
            </div>
          )}
          {user?.status === 'pending' && (
            <>
              <CustomButton
                buttonType={ButtonType.PrimaryOrange}
                title="Approve"
                onClick={() => {
                  updateStatus('approved');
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
          {user?.status === 'rejected' && (
            <>
              <CustomButton
                buttonType={ButtonType.PrimaryOrange}
                title="Approve"
                onClick={() => {
                  updateStatus('approved');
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
