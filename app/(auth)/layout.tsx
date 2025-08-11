'use client';
import { LogoMain } from '@/public/assets';
import Image from 'next/image';
import React from 'react';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex flex-col md:flex-row justify-between min-h-screen border ">
      <div className="hidden md:flex w-full md:w-1/2 items-center justify-center flex-col">
        <h1 className="text-8xl font-bold">
          The <span className="text-primary">GIG</span> Search
        </h1>
        <p className="text-sm mt-4 text-[#555]">Management System For Admin</p>
      </div>
      <div className="relative flex-1 w-full md:w-1/2 bg-white">
        <div className="flex flex-col items-center justify-center min-h-[90vh] md:h-full py-20 md:py-0">
          <div className="flex w-[55%] justify-center flex-col h-full flex-1">
            <Image className="mb-6" src={LogoMain} alt="LoginPageLogo" />
            {children}
          </div>
        </div>
      </div>
    </main>
  );
}
