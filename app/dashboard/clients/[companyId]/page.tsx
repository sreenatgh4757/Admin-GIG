'use client';

import { ButtonType } from '@/app/lib/definitions';
import {
  getCompanyDetails,
  updateCompanyStatus,
} from '@/app/lib/utils/api/admin/clients';
import CustomButton from '@/app/ui/components/atoms/CustomButton';
import CustomStarRating from '@/app/ui/components/atoms/CustomStarRating';
import Loading from '@/app/ui/components/molecules/Loading';
import { ArrowLeftDark, LocationDark } from '@/public/assets';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function UserDetailsPage() {
  const { companyId } = useParams();
  const [isLoading, setIsLoading] = useState(false);
  const [company, setCompany] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    companyDetails(companyId as string);
  }, []);

  const companyDetails = async (companyId: string) => {
    setIsLoading(true);
    try {
      const response = await getCompanyDetails(companyId);
      setCompany(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateStatus = async (status: string) => {
    setIsLoading(true);
    try {
      const response = await updateCompanyStatus(companyId as string, status);

      if (response.status === 'success' && response.data) {
        await companyDetails(companyId as string);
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
  console.log(company);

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
            <h2 className="text-2xl font-bold ml-2">Company Details</h2>
          </div>
          <div className="flex w-full h-full items-center ">
            <Header company={company} updateStatus={updateStatus} />
          </div>
          <div className="flex flex-row w-full gap-4 mb-4">
            <div className="flex flex-col w-1/2 gap-4">
              {/* company description */}
              {company?.companyDescription && (
                <div className="flex w-full bg-white rounded-xl shadow-sm flex-col gap-2 p-4">
                  <h1 className="text-lg sm:text-xl font-bold">
                    Company Description:
                  </h1>
                  <div className="flex flex-col gap-2">
                    <p className="text-sm text-gray-700 whitespace-pre-wrap">
                      {company.companyDescription}
                    </p>
                  </div>
                </div>
              )}
              {/* contact details */}
              {(company?.contactPersonName ||
                company?.companyEmail ||
                company?.contactPersonEmail ||
                company?.contactPersonNumber) && (
                <div className="flex w-full bg-white rounded-xl shadow-sm flex-col gap-2 p-4">
                  <h1 className="text-lg sm:text-xl font-bold">
                    Contact Person Details:
                  </h1>
                  <div className="flex flex-col gap-2">
                    <div className="grid grid-cols-2 gap-2">
                      {company?.contactPersonName && (
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">Name:</span>
                          <span className="text-sm">
                            {company.contactPersonName}
                          </span>
                        </div>
                      )}
                      {company?.contactPersonEmail && (
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">Email:</span>
                          <span className="text-sm">
                            {company.contactPersonEmail}
                          </span>
                        </div>
                      )}
                      {company?.contactPersonNumber && (
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            Phone Number:
                          </span>
                          <span className="text-sm">
                            {company.contactPersonNumber}
                          </span>
                        </div>
                      )}
                      {company?.contactPersonEmail && (
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            Company Email:
                          </span>
                          <span className="text-sm">
                            {company.companyEmail}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
              {/* bank details */}
              {company?.bankDetails && (
                <div className="flex w-full bg-white rounded-xl shadow-sm flex-col gap-2 p-4">
                  <h1 className="text-lg sm:text-xl font-bold">
                    Bank Details:
                  </h1>
                  <div className="flex flex-col gap-2">
                    {company?.bankDetails && (
                      <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            Account Holder:
                          </span>
                          <span className="text-sm">
                            {company.bankDetails.accountHolderName}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            Bank Name:
                          </span>
                          <span className="text-sm">
                            {company.bankDetails.bankName}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            Account Number:
                          </span>
                          <span className="text-sm">
                            {company.bankDetails.accountNumber}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            Sort Code:
                          </span>
                          <span className="text-sm">
                            {company.bankDetails.sortCode}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            Reference:
                          </span>
                          <span className="text-sm">
                            {company.bankDetails.reference}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
              {/* payment details */}
              {company?.paymentDetails && (
                <div className="flex w-full bg-white rounded-xl shadow-sm flex-col gap-2 p-4">
                  <h1 className="text-lg sm:text-xl font-bold">
                    Payment Details:
                  </h1>
                  <div className="flex flex-col gap-2">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex flex-col">
                        <span className="font-semibold text-sm">
                          Billing Request ID:
                        </span>
                        <span className="text-sm">
                          {company.paymentDetails.billingRequestId}
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-semibold text-sm">
                          Billing Request Status:
                        </span>
                        <span className="text-sm capitalize">
                          {company.paymentDetails.billingRequestIdStatus}
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-semibold text-sm">
                          Mandate ID:
                        </span>
                        <span className="text-sm">
                          {company.paymentDetails.mandateId}
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-semibold text-sm">
                          Mandate Status:
                        </span>
                        <span className="text-sm capitalize">
                          {company.paymentDetails.mandateStatus.replace(
                            /_/g,
                            ' ',
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {/* subscription details */}
              {company?.subscription && (
                <div className="flex w-full bg-white rounded-xl shadow-sm flex-col gap-2 p-4">
                  <h1 className="text-lg sm:text-xl font-bold">
                    Subscription Details:
                  </h1>
                  <div className="flex flex-col gap-2">
                    {company?.subscription && (
                      <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">Plan:</span>
                          <span className="text-sm">
                            {company.subscription.plan}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">Status:</span>
                          <span className="text-sm capitalize">
                            {company.subscription.status}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">Amount:</span>
                          <span className="text-sm">
                            £{company.subscription.amount}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            Billing Cycle:
                          </span>
                          <span className="text-sm capitalize">
                            {company.subscription.interval_unit}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            Billing Date:
                          </span>
                          <span className="text-sm">
                            {company.subscription.day_of_month}th of each month
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            Subscription ID:
                          </span>
                          <span className="text-sm">
                            {company.subscription.subscriptionId}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            Start Date:
                          </span>
                          <span className="text-sm">
                            {new Date(
                              company.subscription.start_date,
                            ).toLocaleDateString()}
                          </span>
                        </div>
                        {company.subscription.end_date && (
                          <div className="flex flex-col">
                            <span className="font-semibold text-sm">
                              End Date:
                            </span>
                            <span className="text-sm">
                              {new Date(
                                company.subscription.end_date,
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
              {company?.status === 'active' && (
                <>
                  <div className="flex flex-row w-full bg-white rounded-xl shadow-sm  gap-2 p-4 justify-between items-center">
                    <h1 className="text-lg sm:text-xl font-bold">Rating:</h1>
                    <CustomStarRating rating={company?.rating || 0} />
                  </div>
                  <div className="flex flex-row w-full bg-white rounded-xl shadow-sm  gap-2 p-4 justify-between items-center">
                    <h1 className="text-lg sm:text-xl font-bold">
                      Total totalPayout:
                    </h1>
                    <span className="text-sm">
                      £{company?.totalPayout || 0}
                    </span>
                  </div>
                </>
              )}

              {/* documents */}
              {company?.documents && company?.documents?.length > 0 && (
                <div className="flex w-full bg-white rounded-xl shadow-sm flex-col gap-2 p-4">
                  <h1 className="text-lg sm:text-xl font-bold">Documents:</h1>
                  <div className="flex flex-col gap-2">
                    {company?.documents?.map((doc: any) => (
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
                            {doc.link && (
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
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* work addresses */}
              {company?.workAddress && company?.workAddress.length > 0 && (
                <div className="flex w-full bg-white rounded-xl shadow-sm flex-col gap-2 p-4">
                  <h1 className="text-lg sm:text-xl font-bold">
                    Work Addresses:
                  </h1>
                  <div className="flex flex-col gap-4">
                    {company?.workAddress.map((address: any, index: number) => (
                      <div
                        key={address._id}
                        className="flex flex-col gap-2 border-b last:border-b-0 pb-4 last:pb-0"
                      >
                        <h3 className="font-semibold">Address {index + 1}</h3>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="flex flex-col col-span-2">
                            <span className="text-sm">
                              {[
                                address.addressLine1,
                                address.addressLine2,
                                address.addressLine3,
                                address.postTown,
                                address.county,
                                address.postCode,
                                address.country,
                              ]
                                .filter(Boolean)
                                .join(', ')}
                            </span>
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

const Header = ({
  company,
  updateStatus,
}: {
  company: any;
  updateStatus: any;
}) => {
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
    const email = company?.email;
    const subject = `Regarding your user Profile`;
    const body = `Dear ${company?.name},\n\nI am reaching out to ...\n\nSincerely,\n\nSupport\nTeam Gig Search`;

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="flex flex-col sm:flex-row w-full min-h-28 items-center p-2 sm:p-4 bg-white rounded-xl shadow-sm">
      <div className="flex w-full md:w-[12%] xl:w-[10%] justify-center mb-4 sm:mb-0">
        <div className="w-20 h-20 md:w-24 md:h-24 xl:w-28 xl:h-28 rounded-full bg-primary flex items-center justify-center overflow-hidden">
          {company?.companyLogo ? (
            <Image
              src={
                'https://the-gig-search-bucket.s3.eu-west-2.amazonaws.com/' +
                company?.companyLogo
              }
              alt="job"
              className="w-full h-full object-cover"
              width={100}
              height={100}
            />
          ) : (
            <span className="text-4xl text-gray-600 uppercase font-bold">
              {`${company?.companyName?.[0] || ''}${company?.companyName?.[0] || ''}`}
            </span>
          )}
        </div>
      </div>
      <div className="flex flex-col sm:flex-row w-full sm:w-[88%] xl:w-[90%] items-center sm:items-start gap-2 sm:gap-4 md:pl-4">
        <div className="flex flex-col flex-1 items-center sm:items-start text-center sm:text-left">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">
            {company?.companyName}{' '}
            {company?.brandName && `(${company?.brandName})`}
          </h2>
          <h2 className="font-light text-xs text-[#555] px-1">
            {' '}
            Company Registration Number - {company?.CRN} / VAT - {company?.VAT}{' '}
            / Sector - {company?.sector}
          </h2>
          <div className="flex flex-row items-center my-2 gap-2">
            <Image src={LocationDark} alt="location" width={16} height={16} />
            <h2 className="font-light text-sm md:text-md">
              {formatAddress(company?.companyAddress)}
            </h2>
          </div>
        </div>
        <div className="flex flex-col gap-2 w-52">
          {company?.status !== 'pending' && (
            <div className="flex flex-col items-center justify-between gap-2 h-full w-32 self-end">
              <h2 className="font-semibold text-green-800 capitalize my-2">
                {company?.status}
              </h2>
              <CustomButton
                buttonType={ButtonType.NoOutline}
                title="Email User"
                onClick={handleEmail}
              />
            </div>
          )}
          {company?.status === 'pending' && (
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
          {company?.status === 'rejected' && (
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
