import { useState } from 'react';
import type { FormEvent } from 'react';
import { CoupleLayout } from './DynamicLayouts';

export interface EventConfig {
  ceremonyDate: string;
  ceremonyStartTime: string;
  ceremonyEndTime: string;
  ceremonyLocationName: string;
  ceremonyAddress: string;
  ceremonyMapsUrl: string;
  receptionDate: string;
  receptionStartTime: string;
  receptionEndTime: string;
  receptionLocationName: string;
  receptionAddress: string;
  receptionMapsUrl: string;
  groomFullName: string;
  groomNickName: string;
  groomFatherName: string;
  groomMotherName: string;
  groomPhoto: string;
  groomInstagram?: string;
  brideFullName: string;
  brideNickName: string;
  brideFatherName: string;
  brideMotherName: string;
  bridePhoto: string;
  brideInstagram?: string;
  quoteText: string;
  quoteSource: string;
}

interface InvitationContentProps {
  token?: string;
  guestName: string;
  coupleName: string;
  eventConfig: EventConfig;
  apiBaseUrl: string;
  layoutVariant?: 'classic-centered' | 'modern-split' | 'luxury-card' | 'floral-asymmetric';
}

type Status = 'idle' | 'sending' | 'ok' | 'error';

const PLACEHOLDER =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><rect width='400' height='400' fill='%23e5e7eb'/></svg>";

function formatDate(value: string) {
  const d = new Date(value);
  if (isNaN(d.getTime())) return value;
  return d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

const EventCard = (props: { title: string; date: string; time: string; name: string; address: string; mapsUrl: string }) => (
  <div className="bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-3xl p-6 text-center space-y-2 shadow-sm">
    <h3 className="font-[family-name:var(--font-title)] text-xl text-[var(--theme-primary)]">{props.title}</h3>
    <p className="text-sm text-[var(--theme-text)]">{props.date}</p>
    <p className="text-sm text-[var(--theme-text-muted)]">{props.time}</p>
    <p className="text-sm font-semibold text-[var(--theme-text)]">{props.name}</p>
    <p className="text-xs text-[var(--theme-text-muted)]">{props.address}</p>
    <a
      href={props.mapsUrl}
      target="_blank"
      rel="noreferrer"
      className="inline-block mt-2 text-xs px-4 py-2 rounded-full bg-[var(--theme-primary)] text-white"
    >
      Buka Maps
    </a>
  </div>
);

export const InvitationContent = ({
  token,
  guestName,
  coupleName,
  eventConfig: e,
  apiBaseUrl,
  layoutVariant = 'classic-centered',
}: InvitationContentProps) => {
  const [attendance, setAttendance] = useState<'ATTENDING' | 'NOT_ATTENDING'>('ATTENDING');
  const [guestCount, setGuestCount] = useState(1);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (!token) return;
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

  const dateLabel = formatDate(e.ceremonyDate);
  const receptionDateLabel = formatDate(e.receptionDate);

  return (
    <main className="max-w-3xl mx-auto px-6 py-16 space-y-20 font-[family-name:var(--font-body)] text-[var(--theme-text)]">
      <section className="text-center space-y-3">
        <p className="text-xs tracking-widest uppercase text-[var(--theme-text-muted)]">The Wedding of</p>
        <h1 className="font-[family-name:var(--font-script)] text-5xl text-[var(--theme-primary)]">{coupleName}</h1>
        <p className="text-sm text-[var(--theme-text-muted)]">{dateLabel}</p>
        <p className="text-xs text-[var(--theme-text-muted)]">Kepada Yth. {guestName}</p>
      </section>

      {e.quoteText && (
      <section className="text-center space-y-3 max-w-xl mx-auto">
        <p className="text-sm italic leading-relaxed text-[var(--theme-text-muted)]">{e.quoteText}</p>
        <p className="text-xs font-semibold text-[var(--theme-primary)]">{e.quoteSource}</p>
      </section>
      )}

      <CoupleLayout
        variant={layoutVariant}
        groom={{
          fullName: e.groomFullName,
          nickName: e.groomNickName,
          fatherName: e.groomFatherName,
          motherName: e.groomMotherName,
          photoUrl: e.groomPhoto || PLACEHOLDER,
          instagram: e.groomInstagram,
        }}
        bride={{
          fullName: e.brideFullName,
          nickName: e.brideNickName,
          fatherName: e.brideFatherName,
          motherName: e.brideMotherName,
          photoUrl: e.bridePhoto || PLACEHOLDER,
          instagram: e.brideInstagram,
        }}
      />

      <section className="grid md:grid-cols-2 gap-6">
        <EventCard
          title="Akad Nikah"
          date={dateLabel}
          time={`${e.ceremonyStartTime} - ${e.ceremonyEndTime} WIB`}
          name={e.ceremonyLocationName}
          address={e.ceremonyAddress}
          mapsUrl={e.ceremonyMapsUrl}
        />
        <EventCard
          title="Resepsi"
          date={receptionDateLabel}
          time={`${e.receptionStartTime} - ${e.receptionEndTime} WIB`}
          name={e.receptionLocationName}
          address={e.receptionAddress}
          mapsUrl={e.receptionMapsUrl}
        />
      </section>

      {token && (
      <section className="bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-3xl p-6 space-y-4">
        <h2 className="font-[family-name:var(--font-title)] text-2xl text-center text-[var(--theme-primary)]">RSVP</h2>
        {status === 'ok' ? (
          <p className="text-center text-sm">Terima kasih, konfirmasi Anda sudah tersimpan.</p>
        ) : (
          <form onSubmit={submit} className="space-y-3">
            <select
              value={attendance}
              onChange={(ev) => setAttendance(ev.target.value as 'ATTENDING' | 'NOT_ATTENDING')}
              className="w-full rounded-xl border border-[var(--theme-border)] bg-transparent p-3 text-sm"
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
                className="w-full rounded-xl border border-[var(--theme-border)] bg-transparent p-3 text-sm"
                placeholder="Jumlah tamu"
              />
            )}
            <textarea
              value={message}
              onChange={(ev) => setMessage(ev.target.value)}
              rows={3}
              className="w-full rounded-xl border border-[var(--theme-border)] bg-transparent p-3 text-sm"
              placeholder="Ucapan & doa"
            />
            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full rounded-xl bg-[var(--theme-primary)] text-white py-3 text-sm font-semibold disabled:opacity-60"
            >
              {status === 'sending' ? 'Mengirim...' : 'Kirim'}
            </button>
            {status === 'error' && (
              <p className="text-center text-xs text-red-600">Gagal mengirim, coba lagi.</p>
            )}
          </form>
        )}
      </section>
      )}

      <footer className="text-center text-xs text-[var(--theme-text-muted)]">
        Terima kasih atas doa dan kehadiran Anda.
      </footer>
    </main>
  );
};
