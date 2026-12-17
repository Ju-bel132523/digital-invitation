import { Hono } from 'hono';
import { drizzle } from 'drizzle-orm/d1';
import { rsvpResponses, guests, wishes } from '../db/schema';
import { eq, and } from 'drizzle-orm';

export const rsvpRouter = new Hono<{ Bindings: { DB: D1Database } }>();

rsvpRouter.post('/submit', async (c) => {
  const db = drizzle(c.env.DB);
  const { token, attendance, guestCount, message } = await c.req.json();

  if (!token || !attendance) {
    return c.json({ success: false, error: 'Data tidak lengkap' }, 400);
  }

  const guest = await db.select().from(guests).where(eq(guests.token, token)).get();
  if (!guest || !guest.isActive) {
    return c.json({ success: false, error: 'Undangan tidak valid atau dinonaktifkan' }, 404);
  }

  const existingRsvp = await db.select().from(rsvpResponses).where(eq(rsvpResponses.guestId, guest.id)).get();
  const rsvpId = existingRsvp ? existingRsvp.id : crypto.randomUUID();
  const count = attendance === 'ATTENDING' ? parseInt(guestCount) || 1 : 0;

  if (existingRsvp) {
    await db.update(rsvpResponses)
      .set({ attendance, guestCount: count, wishes: message || null, updatedAt: new Date().toISOString() })
      .where(eq(rsvpResponses.id, rsvpId));
  } else {
    await db.insert(rsvpResponses).values({
      id: rsvpId,
      tenantId: guest.tenantId,
      guestId: guest.id,
      attendance,
      guestCount: count,
      wishes: message || null,
    });
  }

  if (message && message.trim()) {
    await db.insert(wishes).values({
      id: crypto.randomUUID(),
      tenantId: guest.tenantId,
      guestName: guest.name,
      message,
      isApproved: false,
    });
  }

  return c.json({ success: true, message: 'RSVP berhasil disimpan' });
});
