import { Hono } from 'hono';
import { drizzle } from 'drizzle-orm/d1';
import { guests, tenants, eventConfigs } from '../db/schema';
import { eq, and, like } from 'drizzle-orm';
import { authMiddleware } from '../middlewares/auth';
import { generateGuestToken } from '../services/token';

export const guestRouter = new Hono<{ Bindings: { DB: D1Database } }>();

// PUBLIC: Ambil detail undangan berdasarkan Token Tamu
guestRouter.get('/invite/:token', async (c) => {
  const db = drizzle(c.env.DB);
  const token = c.req.param('token');

  const guest = await db.select().from(guests).where(eq(guests.token, token)).get();
  if (!guest || !guest.isActive) {
    return c.json({ success: false, error: 'Undangan tidak ditemukan atau dinonaktifkan' }, 404);
  }

  await db.update(guests)
    .set({ lastVisitedAt: new Date().toISOString(), status: 'READ' })
    .where(eq(guests.id, guest.id));

  const tenant = await db.select().from(tenants).where(eq(tenants.id, guest.tenantId)).get();
  const eventConfig = await db.select().from(eventConfigs).where(eq(eventConfigs.tenantId, guest.tenantId)).get();

  return c.json({
    success: true,
    guest: { name: guest.name, category: guest.category, token: guest.token },
    tenant: { id: tenant?.id, slug: tenant?.slug, coupleName: tenant?.coupleName },
    eventConfig
  });
});

// ROUTE ADMIN PROTECTED
guestRouter.use('*', authMiddleware);

guestRouter.get('/', async (c) => {
  const db = drizzle(c.env.DB);
  const user = c.get('user');
  const search = c.req.query('q') || '';
  const category = c.req.query('category') || '';

  let conditions = [eq(guests.tenantId, user.tenantId)];
  if (search) conditions.push(like(guests.name, `%${search}%`));
  if (category) conditions.push(eq(guests.category, category));

  const list = await db.select().from(guests).where(and(...conditions)).all();
  return c.json({ success: true, data: list });
});

guestRouter.post('/', async (c) => {
  const db = drizzle(c.env.DB);
  const user = c.get('user');
  const { name, phoneNumber, category } = await c.req.json();

  if (!name) return c.json({ success: false, error: 'Nama tamu wajib diisi' }, 400);

  const token = generateGuestToken();
  const newGuest = {
    id: crypto.randomUUID(),
    tenantId: user.tenantId,
    name,
    token,
    phoneNumber: phoneNumber || null,
    category: category || 'Umum',
    status: 'PENDING' as const,
    isSent: false,
    isActive: true,
  };

  await db.insert(guests).values(newGuest);
  return c.json({ success: true, data: newGuest });
});

guestRouter.post('/bulk', async (c) => {
  const db = drizzle(c.env.DB);
  const user = c.get('user');
  const { items } = await c.req.json();

  if (!Array.isArray(items) || items.length === 0) {
    return c.json({ success: false, error: 'Data tamu kosong' }, 400);
  }

  const inserted = [];
  for (const item of items) {
    if (!item.name) continue;
    const guestObj = {
      id: crypto.randomUUID(),
      tenantId: user.tenantId,
      name: item.name,
      token: generateGuestToken(),
      phoneNumber: item.phoneNumber || null,
      category: item.category || 'Umum',
      status: 'PENDING' as const,
      isSent: false,
      isActive: true,
    };
    await db.insert(guests).values(guestObj);
    inserted.push(guestObj);
  }

  return c.json({ success: true, count: inserted.length, data: inserted });
});

guestRouter.delete('/:id', async (c) => {
  const db = drizzle(c.env.DB);
  const user = c.get('user');
  const id = c.req.param('id');

  await db.delete(guests).where(and(eq(guests.id, id), eq(guests.tenantId, user.tenantId)));
  return c.json({ success: true, message: 'Tamu berhasil dihapus' });
});
