'use server';
import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
// This import ensures this code only runs on the server
// and cannot be imported by client components
import 'server-only';

const secretKey = process.env.SESSION_SECRET;
const encodedKey = new TextEncoder().encode(secretKey);

// User Object
export type UserObject = {
  userId: string;
  email: string;
  role: string;
  token: string;
};

// Session Payload
export type SessionPayload = {
  user: UserObject;
  expiresAt: Date;
};

export async function createSession(userObject: UserObject) {
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  const session = await encrypt({ user: userObject, expiresAt });

  cookies().set('session', session, {
    httpOnly: true,
    secure: true,
    expires: expiresAt,
  });
}

export async function deleteSession() {
  cookies().delete('session');
}

export async function encrypt(payload: SessionPayload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(encodedKey);
}

export async function decrypt(session: string | undefined = '') {
  try {
    const { payload } = await jwtVerify(session, encodedKey, {
      algorithms: ['HS256'],
    });
    return payload;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    // console.log('Failed to verify session', error);
  }
}
