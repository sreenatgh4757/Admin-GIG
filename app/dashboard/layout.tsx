'use client';
import TopNav from '@/app/ui/components/organisms/TopNav';
import React, { useState } from 'react';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isNavOpen, setIsNavOpen] = useState(false);
  return (
    <div className="relative flex flex-col w-full min-h-screen h-full bg-foreground">
      <div className="flex w-full px-[10%]">
        <TopNav />
      </div>
      <div className="flex-1">{children}</div>
      {isNavOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsNavOpen(false)}
        />
      )}
    </div>
  );
}
