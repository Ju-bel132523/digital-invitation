import { sqliteTable, text, integer, uniqueIndex, index } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

// 1. Users (Tenant Admin / Pasangan & Super Admin)
export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  name: text('name').notNull(),
  role: text('role', { enum: ['SUPER_ADMIN', 'TENANT_ADMIN'] }).default('TENANT_ADMIN').notNull(),
  isActive: integer('is_active', { mode: 'boolean' }).default(true).notNull(),
  tenantId: text('tenant_id').references(() => tenants.id, { onDelete: 'cascade' }),
  createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: text('updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
});

// 2. Tenants (Multi-Tenant Core)
export const tenants = sqliteTable('tenants', {
  id: text('id').primaryKey(),
  slug: text('slug').notNull().unique(), // URL: domain.com/i/slug/token
  coupleName: text('couple_name').notNull(), // "Adrian & Bianca"
  planType: text('plan_type', { enum: ['BASIC', 'PREMIUM', 'LUXURY'] }).default('PREMIUM').notNull(),
  isActive: integer('is_active', { mode: 'boolean' }).default(true).notNull(),
  expiresAt: text('expires_at'),
  createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: text('updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
}, (table) => ({
  slugIdx: uniqueIndex('tenant_slug_idx').on(table.slug),
}));

// 3. Event Configuration (Konten Undangan Lengkap)
export const eventConfigs = sqliteTable('event_configs', {
  id: text('id').primaryKey(),
  tenantId: text('tenant_id').notNull().references(() => tenants.id, { onDelete: 'cascade' }).unique(),
  
  theme: text('theme', { 
    enum: ['ELEGANT_LUXURY', 'MINIMALIST_MODERN', 'FLORAL_ROMANTIC', 'ISLAMIC_WEDDING', 'TRADITIONAL_INDONESIAN', 'LUXURY_DARK'] 
  }).default('ELEGANT_LUXURY').notNull(),
  primaryColor: text('primary_color').default('#D4AF37').notNull(),
  secondaryColor: text('secondary_color').default('#1A1A1A').notNull(),
  fontFamily: text('font_family').default('Playfair Display').notNull(),

  // Mempelai Pria
  groomFullName: text('groom_full_name').notNull(),
  groomNickName: text('groom_nick_name').notNull(),
  groomFatherName: text('groom_father_name').notNull(),
  groomMotherName: text('groom_mother_name').notNull(),
  groomInstagram: text('groom_instagram'),
  groomPhoto: text('groom_photo'),
  groomAbout: text('groom_about'),

  // Mempelai Wanita
  brideFullName: text('bride_full_name').notNull(),
  brideNickName: text('bride_nick_name').notNull(),
  brideFatherName: text('bride_father_name').notNull(),
  brideMotherName: text('bride_mother_name').notNull(),
  brideInstagram: text('bride_instagram'),
  bridePhoto: text('bride_photo'),
  brideAbout: text('bride_about'),

  // Kutipan / Ayat
  quoteText: text('quote_text'),
  quoteSource: text('quote_source'),

  // Akad Nikah
  ceremonyDate: text('ceremony_date').notNull(),
  ceremonyStartTime: text('ceremony_start_time').notNull(),
  ceremonyEndTime: text('ceremony_end_time').notNull(),
  ceremonyLocationName: text('ceremony_location_name').notNull(),
  ceremonyAddress: text('ceremony_address').notNull(),
  ceremonyMapsUrl: text('ceremony_maps_url').notNull(),
  ceremonyEmbedUrl: text('ceremony_embed_url'),

  // Resepsi
  receptionDate: text('reception_date').notNull(),
  receptionStartTime: text('reception_start_time').notNull(),
  receptionEndTime: text('reception_end_time').notNull(),
  receptionLocationName: text('reception_location_name').notNull(),
  receptionAddress: text('reception_address').notNull(),
  receptionMapsUrl: text('reception_maps_url').notNull(),
  receptionEmbedUrl: text('reception_embed_url'),

  // Media, Video & Story
  preweddingVideoUrl: text('prewedding_video_url'),
  galleryPhotos: text('gallery_photos'), // JSON array string
  loveStory: text('love_story'),         // JSON array string of {year, title, desc, img}
  
  // Wedding Gifts
  bankAccounts: text('bank_accounts'),   // JSON array of {bankName, accountNumber, holderName, qrCodeUrl}
  giftAddress: text('gift_address'),
  giftRecipientName: text('gift_recipient_name'),
  giftPhone: text('gift_phone'),
  
  liveStreamingUrl: text('live_streaming_url'),

  createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: text('updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
});

// 4. Music Configuration
export const musicConfigs = sqliteTable('music_configs', {
  id: text('id').primaryKey(),
  tenantId: text('tenant_id').notNull().references(() => tenants.id, { onDelete: 'cascade' }).unique(),
  audioUrl: text('audio_url').notNull(),
  title: text('title').default('Beautiful Wedding Instrumental').notNull(),
  artist: text('artist').default('Orchestra').notNull(),
  autoPlay: integer('auto_play', { mode: 'boolean' }).default(true).notNull(),
});

// 5. Guests (Tamu Undangan)
export const guests = sqliteTable('guests', {
  id: text('id').primaryKey(),
  tenantId: text('tenant_id').notNull().references(() => tenants.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  token: text('token').notNull().unique(), // cryptographic unique token
  phoneNumber: text('phone_number'),
  category: text('category').default('Umum').notNull(),
  status: text('status', { enum: ['PENDING', 'SENT', 'READ'] }).default('PENDING').notNull(),
  isSent: integer('is_sent', { mode: 'boolean' }).default(false).notNull(),
  sentAt: text('sent_at'),
  lastVisitedAt: text('last_visited_at'),
  isActive: integer('is_active', { mode: 'boolean' }).default(true).notNull(),
  createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: text('updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
}, (table) => ({
  tenantIdx: index('guest_tenant_idx').on(table.tenantId),
  tokenIdx: uniqueIndex('guest_token_idx').on(table.token),
}));

// 6. RSVP Responses
export const rsvpResponses = sqliteTable('rsvp_responses', {
  id: text('id').primaryKey(),
  tenantId: text('tenant_id').notNull().references(() => tenants.id, { onDelete: 'cascade' }),
  guestId: text('guest_id').notNull().references(() => guests.id, { onDelete: 'cascade' }).unique(),
  attendance: text('attendance', { enum: ['ATTENDING', 'NOT_ATTENDING', 'MAYBE'] }).notNull(),
  guestCount: integer('guest_count').default(1).notNull(),
  wishes: text('wishes'),
  submittedAt: text('submitted_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: text('updated_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
}, (table) => ({
  tenantIdx: index('rsvp_tenant_idx').on(table.tenantId),
  guestIdx: uniqueIndex('rsvp_guest_idx').on(table.guestId),
}));

// 7. Guestbook Wishes (Moderated)
export const wishes = sqliteTable('wishes', {
  id: text('id').primaryKey(),
  tenantId: text('tenant_id').notNull().references(() => tenants.id, { onDelete: 'cascade' }),
  guestName: text('guest_name').notNull(),
  message: text('message').notNull(),
  isApproved: integer('is_approved', { mode: 'boolean' }).default(false).notNull(),
  createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
}, (table) => ({
  tenantIdx: index('wish_tenant_idx').on(table.tenantId),
}));
