import clsx from 'clsx';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function NavLinks() {
  const pathname = usePathname();

  const links = [
    {
      href: '/dashboard',
      label: 'Dashboard',
    },
    {
      href: '/dashboard/users',
      label: 'Users',
    },
    {
      href: '/dashboard/jobs',
      label: 'Jobs',
    },
    {
      href: '/dashboard/clients',
      label: 'Clients',
    },
    {
      href: '/dashboard/invoices',
      label: 'Invoices',
    },
    {
      href: '/dashboard/cancellations',
      label: 'Cancellations',
    },
  ];
  console.log(pathname);

  return (
    <>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="flex items-center cursor-pointer mx-2 px-2"
        >
          <div className="flex flex-row items-center">
            <span
              className={clsx('font-semibold text-sm text-black', {
                '!text-[#FF4800]': 
                  link.href === '/dashboard' 
                    ? pathname === link.href 
                    : pathname?.startsWith(link.href),
              })}
            >
              {link.label}
            </span>
          </div>
        </Link>
      ))}
    </>
  );
}
