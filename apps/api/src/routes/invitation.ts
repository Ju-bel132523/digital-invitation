import { Hono } from 'hono';
import { drizzle } from 'drizzle-orm/d1';
import { and, eq } from 'drizzle-orm';
import { tenants, eventConfigs, musicConfigs, guests } from '../db/schema';

export const invitationRouter = new Hono<{ Bindings: { DB: D1Database } }>();

const THEME_IDS: Record<string, string> = {
  ELEGANT_LUXURY: 'elegant-luxury',
  MINIMALIST_MODERN: 'minimalist-modern',
  FLORAL_ROMANTIC: 'floral-romantic',
  ISLAMIC_WEDDING: 'islamic-wedding',
  TRADITIONAL_INDONESIAN: 'traditional-indonesian',
  LUXURY_DARK: 'luxury-dark',
};

// PUBLIC: GET /api/invitation/:slug?token=TOKEN_TAMU
invitationRouter.get('/:slug', async (c) => {
  const db = drizzle(c.env.DB);
  const slug = c.req.param('slug').toLowerCase();
  const token = c.req.query('token');

  const tenant = await db.select().from(tenants).where(eq(tenants.slug, slug)).get();
  if (!tenant || !tenant.isActive) {
    return c.json({ success: false, error: 'Undangan tidak ditemukan' }, 404);
  }
  if (tenant.expiresAt && new Date(tenant.expiresAt).getTime() < Date.now()) {
    return c.json({ success: false, error: 'Undangan sudah tidak aktif' }, 410);
  }

  const cfg = await db.select().from(eventConfigs).where(eq(eventConfigs.tenantId, tenant.id)).get();
  if (!cfg) {
    return c.json({ success: false, error: 'Data acara belum diisi' }, 404);
  }

  const music = await db.select().from(musicConfigs).where(eq(musicConfigs.tenantId, tenant.id)).get();

  let guest: { name: string; token: string } | null = null;
  if (token) {
    const g = await db
      .select()
      .from(guests)
      .where(and(eq(guests.token, token), eq(guests.tenantId, tenant.id)))
      .get();
    if (g && g.isActive) {
      guest = { name: g.name, token: g.token };
      await db
        .update(guests)
        .set({ lastVisitedAt: new Date().toISOString(), status: 'READ' })
        .where(eq(guests.id, g.id));
    }
  }

  return c.json({
    success: true,
    coupleName: tenant.coupleName,
    themeId: THEME_IDS[cfg.theme] || cfg.theme.toLowerCase().replace(/_/g, '-'),
    audioUrl: music ? music.audioUrl : null,
    guest,
    eventConfig: {
      ceremonyDate: cfg.ceremonyDate,
      ceremonyStartTime: cfg.ceremonyStartTime,
      ceremonyEndTime: cfg.ceremonyEndTime,
      ceremonyLocationName: cfg.ceremonyLocationName,
      ceremonyAddress: cfg.ceremonyAddress,
      ceremonyMapsUrl: cfg.ceremonyMapsUrl,
      receptionDate: cfg.receptionDate,
      receptionStartTime: cfg.receptionStartTime,
      receptionEndTime: cfg.receptionEndTime,
      receptionLocationName: cfg.receptionLocationName,
      receptionAddress: cfg.receptionAddress,
      receptionMapsUrl: cfg.receptionMapsUrl,
      groomFullName: cfg.groomFullName,
      groomNickName: cfg.groomNickName,
      groomFatherName: cfg.groomFatherName,
      groomMotherName: cfg.groomMotherName,
      groomPhoto: cfg.groomPhoto ?? '',
      groomInstagram: cfg.groomInstagram ?? '',
      brideFullName: cfg.brideFullName,
      brideNickName: cfg.brideNickName,
      brideFatherName: cfg.brideFatherName,
      brideMotherName: cfg.brideMotherName,
      bridePhoto: cfg.bridePhoto ?? '',
      brideInstagram: cfg.brideInstagram ?? '',
      quoteText: cfg.quoteText ?? '',
      quoteSource: cfg.quoteSource ?? '',
    },
  });
});
