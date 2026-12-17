import { SignJWT, jwtVerify as joseVerify } from 'jose';

export async function generateToken(payload: any, secret: string, expiresIn = '7d'): Promise<string> {
  const secretKey = new TextEncoder().encode(secret);
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(secretKey);
}

export async function jwtVerify(token: string, secret: string): Promise<any> {
  const secretKey = new TextEncoder().encode(secret);
  const { payload } = await joseVerify(token, secretKey);
  return payload;
}

export function generateGuestToken(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
  const array = new Uint8Array(8);
  crypto.getRandomValues(array);
  let token = '';
  for (let i = 0; i < array.length; i++) {
    token += chars[array[i] % chars.length];
  }
  return token;
}
