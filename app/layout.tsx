import '@/app/globals.css';
import { inter, manrope } from '@/ui/fonts';
import type { Metadata } from 'next';
import { Providers } from './_redux/provider';
// Metadata
export const metadata: Metadata = {
  title: 'The Gig App',
  description: 'The Gig App', // TODO: Add actual description
};

// RootLayout
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* Tailwind antialiased
        class which smooths out the font. It's not necessary to use this class, but it adds a nice touch. 
      */}
      <body
        className={`${manrope.variable} ${inter.variable} ${inter.className} antialiased bg-foreground text-background`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
