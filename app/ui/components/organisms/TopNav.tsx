'use client';

import { logout } from '@/app/(auth)/login/action';
import NavLinks from '@/app/ui/components/molecules/NavLinks';
import {
  LogoLight,
  LogoutIcon,
  NotificationLight,
  SettingsLight,
} from '@/public/assets';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export default function TopNav() {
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
    <div className="flex flex-row w-full p-4">
      <div className="flex h-full items-center">
        <h4 className="text-xl font-bold">
          The <span className="text-[#FFB600]">GIG</span> search
        </h4>
      </div>
      <div className="flex flex-grow justify-center">
        <div className="flex items-center">
          <NavLinks />
        </div>
      </div>
      <div className="flex items-center">
        <div className="flex gap-4 items-center">
          <Image
            className="w-[20px] h-[20px]"
            src={NotificationLight}
            alt="notification"
          />
          <Image
            className="w-[20px] h-[20px]"
            src={SettingsLight}
            alt="settings"
          />
        </div>
        <div
          className="flex items-center bg-[#23262A] w-12 h-12 rounded-full justify-center ml-4 cursor-pointer"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          <Image className="w-[20px] h-[20px]" src={LogoLight} alt="logo" />
        </div>
      </div>

      {isDropdownOpen && (
        <div
          className="absolute right-[10%] top-[136px] md:top-[72px] mt-2 w-[360px] rounded-lg shadow-lg bg-white ring-1 ring-black ring-opacity-5 before:content-[''] before:absolute before:top-[-6px] before:right-8 before:w-3 before:h-3 before:bg-white before:transform before:rotate-45 before:border-l before:border-t before:border-gray-200 border border-gray-200 z-50"
          ref={dropdownRef}
        >
          <div className="p-1 m-2" role="menu">
            <Link
              href="/dashboard"
              className={`block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:bg-primary hover:text-white rounded-lg mt-2 ${pathname === '/dashboard' ? 'bg-[#eee]' : ''} mb-1`}
              role="menuitem"
            >
              Dashboard
            </Link>
            <Link
              href="/dashboard/users"
              className={`block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:bg-primary hover:text-white rounded-lg mt-2 ${pathname === '/dashboard/users' ? 'bg-[#eee]' : ''} mb-1`}
              role="menuitem"
            >
              Users
            </Link>
            <Link
              href="/dashboard/jobs"
              className={`block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:bg-primary hover:text-white rounded-lg ${pathname === '/dashboard/jobs' ? 'bg-[#eee]' : ''} mb-1`}
              role="menuitem"
            >
              Jobs
            </Link>

            <Link
              href="/dashboard/clients"
              className={`block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:bg-primary hover:text-white rounded-lg ${pathname === '/dashboard/clients' ? 'bg-[#eee]' : ''} mb-1`}
              role="menuitem"
            >
              Clients
            </Link>
            <Link
              href="/dashboard/invoices"
              className={`block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:bg-primary hover:text-white rounded-lg ${pathname === '/dashboard/invoices' ? 'bg-[#eee]' : ''} mb-1`}
              role="menuitem"
            >
              Invoices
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
