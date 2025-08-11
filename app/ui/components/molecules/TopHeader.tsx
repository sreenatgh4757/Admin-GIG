'use client';
import { logout } from '@/app/(auth)/login/action';
import { IUser } from '@/app/_redux/slices/userDataSlice';
import { LogoutIcon } from '@/public/assets';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export default function TopHeader({ user }: { user: IUser }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="flex w-full h-12 rounded-xl bg-white p-4 my-2 items-center justify-between">
      <span>Hi! {user?.firstName} 👋</span>
      <div
        className="flex flex-row items-center cursor-pointer"
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
      >
        <div className="flex w-8 h-8 rounded-full bg-primary mx-1">
          {user?.company?.companyLogo && (
            <Image
              className="w-full h-full rounded-full"
              src={
                'https://the-gig-search-bucket.s3.eu-west-2.amazonaws.com/' +
                user?.company?.companyLogo
              }
              width={100}
              height={100}
              alt="company logo"
            />
          )}
        </div>
        <div className="flex flex-col mx-1 h-full justify-center">
          <span className="text-[12px] font-light">
            {user?.firstName} {user?.lastName}
          </span>
          <span className="text-[10px] text-greyText font-light capitalize">
            admin
          </span>
        </div>
      </div>
      {isDropdownOpen && (
        <div
          className="absolute right-10 top-[136px] md:top-[72px] mt-2 w-[360px] rounded-lg shadow-lg bg-white ring-1 ring-black ring-opacity-5 before:content-[''] before:absolute before:top-[-6px] before:right-40 before:w-3 before:h-3 before:bg-white before:transform before:rotate-45 before:border-l before:border-t before:border-gray-200 border border-gray-200 z-50"
          ref={dropdownRef}
        >
          <div className="p-1 m-2" role="menu">
            <div className="flex flex-row w-full items-center gap-2 border-b h-14 p-2 pb-4">
              <div className="flex w-12 h-12 rounded-full bg-primary mx-1">
                {user?.company?.companyLogo && (
                  <Image
                    className="w-full h-full rounded-full"
                    src={
                      'https://the-gig-search-bucket.s3.eu-west-2.amazonaws.com/' +
                      user?.company?.companyLogo
                    }
                    width={100}
                    height={100}
                    alt="company logo"
                  />
                )}
              </div>
              <div className="flex flex-col">
                <span className="text-[12px] font-semibold">
                  {user?.company?.companyName}
                </span>
                <span className="text-[10px] text-greyText font-light capitalize">
                  {user?.company?.companyAddress?.addressLine1},{' '}
                  {user?.company?.companyAddress?.addressLine2},{' '}
                  {user?.company?.companyAddress?.postTown}
                </span>
              </div>
            </div>
            <Link
              href="/dashboard/profile"
              className={`block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:bg-primary hover:text-white rounded-lg mt-2 ${pathname === '/dashboard/profile' ? 'bg-primary !text-white' : ''} mb-1`}
              role="menuitem"
            >
              Profile details
            </Link>
            <Link
              href="/onboarding/sector-details"
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:bg-primary hover:text-white rounded-lg mb-1"
              role="menuitem"
            >
              Company details
            </Link>

            <Link
              href="/dashboard/profile/bank-details"
              className={`block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:bg-primary hover:text-white rounded-lg ${pathname === '/dashboard/profile/bank-details' ? 'bg-primary !text-white' : ''} mb-1`}
              role="menuitem"
            >
              Bank details
            </Link>
            <Link
              href="/dashboard/profile/subscriptions"
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:bg-primary hover:text-white rounded-lg mb-1"
              role="menuitem"
            >
              Subscriptions
            </Link>
            <div
              onClick={() => logout()}
              className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg mt-24 gap-2"
              role="menuitem"
            >
              <Image src={LogoutIcon} alt="TGS Hero" className="w-4 h-4" />
              <span className="">Logout</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
