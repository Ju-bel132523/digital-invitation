import { Hono } from 'hono';
import { drizzle } from 'drizzle-orm/d1';
import { users, tenants } from '../db/schema';
import { eq } from 'drizzle-orm';
import { generateToken } from '../services/token';

export const authRouter = new Hono<{ Bindings: { DB: D1Database; JWT_SECRET: string } }>();

async function hashPassword(password: string): Promise<string> {
  const msgUint8 = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

authRouter.post('/register', async (c) => {
  const db = drizzle(c.env.DB);
  const { email, password, name, coupleName, slug } = await c.req.json();

  if (!email || !password || !name || !coupleName || !slug) {
    return c.json({ success: false, error: 'Semua field wajib diisi' }, 400);
  }

  const existingTenant = await db.select().from(tenants).where(eq(tenants.slug, slug)).get();
  if (existingTenant) {
    return c.json({ success: false, error: 'Slug URL sudah digunakan' }, 400);
  }

  const existingUser = await db.select().from(users).where(eq(users.email, email)).get();
  if (existingUser) {
    return c.json({ success: false, error: 'Email sudah terdaftar' }, 400);
  }

  const tenantId = crypto.randomUUID();
  const userId = crypto.randomUUID();
  const passwordHash = await hashPassword(password);

  await db.insert(tenants).values({
    id: tenantId,
    slug,
    coupleName,
    planType: 'PREMIUM',
    isActive: true,
  });

  await db.insert(users).values({
    id: userId,
    email,
    passwordHash,
    name,
    role: 'TENANT_ADMIN',
    tenantId,
    isActive: true,
  });

  const token = await generateToken({ userId, tenantId, role: 'TENANT_ADMIN' }, c.env.JWT_SECRET);

  return c.json({
    success: true,
    message: 'Registrasi berhasil',
    token,
    user: { id: userId, email, name, tenantId, slug }
  });
});

authRouter.post('/login', async (c) => {
  const db = drizzle(c.env.DB);
  const { email, password } = await c.req.json();

  const user = await db.select().from(users).where(eq(users.email, email)).get();
  if (!user) {
    return c.json({ success: false, error: 'Email atau password salah' }, 401);
  }

  const inputHash = await hashPassword(password);
  if (user.passwordHash !== inputHash) {
    return c.json({ success: false, error: 'Email atau password salah' }, 401);
  }

  const tenant = user.tenantId 
    ? await db.select().from(tenants).where(eq(tenants.id, user.tenantId)).get() 
    : null;

  const token = await generateToken({
    userId: user.id,
    tenantId: user.tenantId,
    role: user.role
  }, c.env.JWT_SECRET);

  return c.json({
    success: true,
    token,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      tenantId: user.tenantId,
      slug: tenant?.slug || null,
      coupleName: tenant?.coupleName || null
    }
  });
});
