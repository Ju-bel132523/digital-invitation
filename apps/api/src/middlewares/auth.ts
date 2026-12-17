import { Context, Next } from 'hono';
import { jwtVerify } from '../services/token';

export async function authMiddleware(c: Context, next: Next) {
  const authHeader = c.req.header('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return c.json({ success: false, error: 'Unauthorized, token missing' }, 401);
  }

  const token = authHeader.split(' ')[1];
  try {
    const payload = await jwtVerify(token, c.env.JWT_SECRET);
    c.set('user', payload);
    await next();
  } catch (err) {
    return c.json({ success: false, error: 'Invalid or expired token' }, 401);
  }
}
