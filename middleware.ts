'use server';
import { decrypt, SessionPayload } from '@/app/lib/session';
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

const protectedRoutes = ['/dashboard', '/dashboard/*', '/onboarding/*'];
const publicRoutes = ['/login', '/signup', '/forgot'];

export default async function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const isProtectedRoute = protectedRoutes.some((route) =>
    route.endsWith('/*') ? path.startsWith(route.slice(0, -2)) : path === route,
  );
  const isPublicRoute = publicRoutes.includes(path);

  const cookie = cookies().get('session')?.value;
  const session = (await decrypt(cookie)) as SessionPayload;

  if (isProtectedRoute && !session?.user?.userId) {
    console.log('redirecting to login');
    return NextResponse.redirect(new URL('/login', req.nextUrl));
  }

  if (isPublicRoute && session?.user?.userId) {
    return NextResponse.redirect(new URL('/dashboard', req.nextUrl));
  }

  if (path === '/' && session?.user?.userId) {
    return NextResponse.redirect(new URL('/dashboard', req.nextUrl));
  } else if (path === '/' && !session?.user?.userId) {
    console.log('redirecting to login');
    return NextResponse.redirect(new URL('/login', req.nextUrl));
  }

  return NextResponse.next();
}
