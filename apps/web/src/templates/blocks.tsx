import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import type { EventConfig } from '../components/InvitationContent';

/*
  Kontrak warna: setiap template memasang variabel CSS ini di elemen paling luar,
  lalu blok di file ini otomatis mengikuti.
  --tpl-ink, --tpl-muted, --tpl-accent, --tpl-card, --tpl-border, --tpl-font-head, --tpl-font-body
*/

export interface TemplateProps {
  coupleName: string;
  guestName: string;
  token?: string;
  eventConfig: EventConfig;
  apiBaseUrl: string;
  onOpen?: () => void;
}

export function formatDate(value: string) {
  const d = new Date(value);
  if (isNaN(d.getTime())) return value;
  return d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

// Jam acara dianggap WIB (+07:00)
export function eventTimestamp(date: string, time: string): number {
  const t = Date.parse(`${date.slice(0, 10)}T${time || '00:00'}:00+07:00`);
  return isNaN(t) ? Date.parse(date) : t;
}

export const Countdown = ({ target }: { target: number }) => {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (isNaN(target)) return null;
  const diff = Math.max(0, target - now);
  const items: { label: string; value: number }[] = [
    { label: 'Hari', value: Math.floor(diff / 86400000) },
    { label: 'Jam', value: Math.floor(diff / 3600000) % 24 },
    { label: 'Menit', value: Math.floor(diff / 60000) % 60 },
    { label: 'Detik', value: Math.floor(diff / 1000) % 60 },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, maxWidth: 340, margin: '0 auto' }}>
      {items.map((it) => (
        <div
          key={it.label}
          style={{
            border: '1px solid var(--tpl-border)',
            borderRadius: 10,
            padding: '12px 4px',
            color: 'var(--tpl-ink)',
          }}
        >
          <div style={{ fontFamily: 'var(--tpl-font-head)', fontSize: 24 }}>{String(it.value).padStart(2, '0')}</div>
          <div style={{ fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--tpl-muted)' }}>
            {it.label}
          </div>
        </div>
      ))}
    </div>
  );
};

export const EventCard = (props: {
  title: string;
  date: string;
  time: string;
  name: string;
  address: string;
  mapsUrl: string;
}) => (
  <div
    style={{
      background: 'var(--tpl-card)',
      border: '1px solid var(--tpl-border)',
      borderRadius: 18,
      padding: '24px 20px',
      textAlign: 'center',
      color: 'var(--tpl-ink)',
    }}
  >
    <h3 style={{ fontFamily: 'var(--tpl-font-head)', fontSize: 20, letterSpacing: '0.12em', margin: 0 }}>
      {props.title}
    </h3>
    <p style={{ margin: '12px 0 2px', fontSize: 15 }}>{props.date}</p>
    <p style={{ margin: 0, fontSize: 14, color: 'var(--tpl-muted)' }}>{props.time}</p>
    <p style={{ margin: '14px 0 2px', fontSize: 16, fontWeight: 600 }}>{props.name}</p>
    <p style={{ margin: 0, fontSize: 13, color: 'var(--tpl-muted)' }}>{props.address}</p>
    <a
      href={props.mapsUrl}
      target="_blank"
      rel="noreferrer"
      style={{
        display: 'inline-block',
        marginTop: 16,
        padding: '9px 20px',
        borderRadius: 999,
        fontSize: 12,
        letterSpacing: '0.1em',
        textDecoration: 'none',
        background: 'var(--tpl-accent)',
        color: '#fff',
      }}
    >
      Buka Maps
    </a>
  </div>
);

const field = {
  width: '100%',
  boxSizing: 'border-box' as const,
  padding: 12,
  borderRadius: 10,
  border: '1px solid var(--tpl-border)',
  background: 'transparent',
  color: 'var(--tpl-ink)',
  fontSize: 14,
  fontFamily: 'inherit',
};

export const RsvpForm = ({ token, apiBaseUrl }: { token: string; apiBaseUrl: string }) => {
  const [attendance, setAttendance] = useState<'ATTENDING' | 'NOT_ATTENDING'>('ATTENDING');
  const [guestCount, setGuestCount] = useState(1);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch(`${apiBaseUrl}/api/rsvp/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, attendance, guestCount, message }),
      });
      const data = await res.json();
      setStatus(data.success ? 'ok' : 'error');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'ok') {
    return <p style={{ color: 'var(--tpl-ink)', fontSize: 15 }}>Terima kasih, konfirmasi Anda sudah tersimpan.</p>;
  }

  return (
    <form onSubmit={submit} style={{ display: 'grid', gap: 12, maxWidth: 360, margin: '0 auto', textAlign: 'left' }}>
      <select
        value={attendance}
        onChange={(ev) => setAttendance(ev.target.value as 'ATTENDING' | 'NOT_ATTENDING')}
        style={field}
      >
        <option value="ATTENDING">Hadir</option>
        <option value="NOT_ATTENDING">Tidak Hadir</option>
      </select>
      {attendance === 'ATTENDING' && (
        <input
          type="number"
          min={1}
          max={10}
          value={guestCount}
          onChange={(ev) => setGuestCount(Number(ev.target.value) || 1)}
          placeholder="Jumlah tamu"
          style={field}
        />
      )}
      <textarea
        value={message}
        onChange={(ev) => setMessage(ev.target.value)}
        rows={3}
        placeholder="Ucapan & doa"
        style={field}
      />
      <button
        type="submit"
        disabled={status === 'sending'}
        style={{
          padding: 13,
          borderRadius: 10,
          border: 'none',
          background: 'var(--tpl-accent)',
          color: '#fff',
          fontSize: 14,
          letterSpacing: '0.1em',
          opacity: status === 'sending' ? 0.6 : 1,
        }}
      >
        {status === 'sending' ? 'Mengirim...' : 'Kirim'}
      </button>
      {status === 'error' && (
        <p style={{ color: '#b3261e', fontSize: 12, textAlign: 'center', margin: 0 }}>Gagal mengirim, coba lagi.</p>
      )}
    </form>
  );
};
