import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { authRouter } from './routes/auth';
import { guestRouter } from './routes/guests';
import { rsvpRouter } from './routes/rsvp';
import { invitationRouter } from './routes/invitation';

type Bindings = {
  DB: D1Database;
  JWT_SECRET: string;
  APP_URL: string;
};

const app = new Hono<{ Bindings: Bindings }>();

app.use('*', cors({
  origin: '*',
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
}));

app.get('/api/health', (c) => c.json({ status: 'ok' }));

app.route('/api/auth', authRouter);
app.route('/api/guests', guestRouter);
app.route('/api/rsvp', rsvpRouter);
app.route('/api/invitation', invitationRouter);
export default app;
