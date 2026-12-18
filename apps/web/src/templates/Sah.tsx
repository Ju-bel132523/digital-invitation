import { useEffect, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Countdown, EventCard, RsvpForm, eventTimestamp, formatDate } from './blocks';
import type { TemplateProps } from './blocks';

const GREEN = '#0f3d2e';
const GOLD = '#d9bd6a';

const HEAD = "'Cinzel', 'Cormorant Garamond', Georgia, serif";
const BODY = "'Cormorant Garamond', Georgia, serif";

const Emblem = ({ size }: { size: number }) => (
  <svg viewBox="0 0 100 100" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="0.8">
    {[0, 45, 90, 135].map((a) => (
      <ellipse key={a} cx="50" cy="50" rx="30" ry="11" transform={`rotate(${a} 50 50)`} />
    ))}
    <circle cx="50" cy="50" r="8" />
    <circle cx="50" cy="50" r="40" />
    <circle cx="50" cy="50" r="44" strokeDasharray="1 2.2" />
  </svg>
);

const Reveal = ({ children }: { children: ReactNode }) => (
  <motion.section
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.7 }}
    style={{ padding: '48px 24px', textAlign: 'center' }}
  >
    {children}
  </motion.section>
);

const Label = ({ children }: { children: ReactNode }) => (
  <p
    style={{
      fontFamily: HEAD,
      fontSize: 11,
      letterSpacing: '0.35em',
      textTransform: 'uppercase',
      color: 'var(--tpl-accent)',
      margin: '0 0 18px',
    }}
  >
    {children}
  </p>
);

const Person = (props: {
  role: string;
  fullName: string;
  parents: string;
  photo: string;
  instagram?: string;
}) => (
  <div style={{ margin: '0 auto 40px' }}>
    <div
      style={{
        width: 190,
        aspectRatio: '3 / 4',
        margin: '0 auto 20px',
        borderRadius: '999px 999px 14px 14px',
        overflow: 'hidden',
        border: '2px solid var(--tpl-accent)',
        padding: 5,
        boxSizing: 'border-box',
        background: 'var(--tpl-card)',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '999px 999px 10px 10px',
          overflow: 'hidden',
          background: '#d6dcd3',
        }}
      >
        {props.photo && (
          <img src={props.photo} alt={props.fullName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        )}
      </div>
    </div>
    <h3 style={{ fontFamily: BODY, fontSize: 30, fontWeight: 600, margin: '0 0 8px', color: 'var(--tpl-ink)' }}>
      {props.fullName}
    </h3>
    <p style={{ margin: 0, fontSize: 16, color: 'var(--tpl-muted)', lineHeight: 1.5 }}>
      {props.role} {props.parents}
    </p>
    {props.instagram && (
      <a
        href={`https://instagram.com/${props.instagram}`}
        target="_blank"
        rel="noreferrer"
        style={{ display: 'inline-block', marginTop: 8, fontSize: 14, color: 'var(--tpl-accent)', textDecoration: 'none' }}
      >
        @{props.instagram}
      </a>
    )}
  </div>
);

export const Sah = ({ guestName, token, eventConfig: e, apiBaseUrl, onOpen }: TemplateProps) => {
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [opened]);

  const open = () => {
    setOpened(true);
    if (onOpen) onOpen();
  };

  const vars = {
    '--tpl-ink': GREEN,
    '--tpl-muted': '#5b6f64',
    '--tpl-accent': '#a88a34',
    '--tpl-card': '#fbf7ec',
    '--tpl-border': 'rgba(168,138,52,0.5)',
    '--tpl-font-head': HEAD,
    '--tpl-font-body': BODY,
  } as CSSProperties;

  const darkVars = {
    '--tpl-ink': '#f1e6c6',
    '--tpl-muted': '#b9c7bd',
    '--tpl-accent': GOLD,
    '--tpl-card': 'rgba(255,255,255,0.05)',
    '--tpl-border': 'rgba(217,189,106,0.5)',
  } as CSSProperties;

  return (
    <div style={{ ...vars, fontFamily: BODY, background: '#f5efe0', color: GREEN, minHeight: '100vh' }}>
      {/* ISI UNDANGAN */}
      <main style={{ maxWidth: 520, margin: '0 auto' }}>
        <section
          style={{
            ...darkVars,
            background: `linear-gradient(180deg, ${GREEN} 0%, #0a2c21 100%)`,
            color: 'var(--tpl-ink)',
            textAlign: 'center',
            padding: '72px 28px 64px',
          }}
        >
          <div style={{ color: GOLD, display: 'inline-block' }}>
            <Emblem size={64} />
          </div>
          <p style={{ fontFamily: HEAD, fontSize: 11, letterSpacing: '0.4em', margin: '20px 0 16px', color: GOLD }}>
            THE WEDDING OF
          </p>
          <h1 style={{ fontFamily: BODY, fontWeight: 400, fontSize: 52, lineHeight: 1.05, margin: 0, color: '#f1e6c6' }}>
            {e.groomNickName}
            <span style={{ display: 'block', fontSize: 26, color: GOLD, margin: '6px 0' }}>&amp;</span>
            {e.brideNickName}
          </h1>
          <p style={{ marginTop: 24, fontSize: 17, color: '#d6dccf' }}>{formatDate(e.ceremonyDate)}</p>
        </section>

        {e.quoteText && (
          <Reveal>
            <p style={{ fontSize: 18, fontStyle: 'italic', lineHeight: 1.7, margin: '0 0 12px' }}>{e.quoteText}</p>
            <p style={{ fontFamily: HEAD, fontSize: 12, letterSpacing: '0.2em', color: 'var(--tpl-accent)', margin: 0 }}>
              {e.quoteSource}
            </p>
          </Reveal>
        )}

        <Reveal>
          <Label>Mempelai</Label>
          <Person
            role="Putra dari"
            fullName={e.groomFullName}
            parents={`Bapak ${e.groomFatherName} & Ibu ${e.groomMotherName}`}
            photo={e.groomPhoto}
            instagram={e.groomInstagram}
          />
          <p style={{ fontFamily: BODY, fontSize: 40, color: 'var(--tpl-accent)', margin: '0 0 32px' }}>&amp;</p>
          <Person
            role="Putri dari"
            fullName={e.brideFullName}
            parents={`Bapak ${e.brideFatherName} & Ibu ${e.brideMotherName}`}
            photo={e.bridePhoto}
            instagram={e.brideInstagram}
          />
        </Reveal>

        <section
          style={{
            ...darkVars,
            background: GREEN,
            color: 'var(--tpl-ink)',
            padding: '56px 24px',
            textAlign: 'center',
          }}
        >
          <Label>Menuju Hari Bahagia</Label>
          <Countdown target={eventTimestamp(e.ceremonyDate, e.ceremonyStartTime)} />
        </section>

        <Reveal>
          <Label>Rangkaian Acara</Label>
          <div style={{ display: 'grid', gap: 20 }}>
            <EventCard
              title="AKAD NIKAH"
              date={formatDate(e.ceremonyDate)}
              time={`${e.ceremonyStartTime} - ${e.ceremonyEndTime} WIB`}
              name={e.ceremonyLocationName}
              address={e.ceremonyAddress}
              mapsUrl={e.ceremonyMapsUrl}
            />
            <EventCard
              title="RESEPSI"
              date={formatDate(e.receptionDate)}
              time={`${e.receptionStartTime} - ${e.receptionEndTime} WIB`}
              name={e.receptionLocationName}
              address={e.receptionAddress}
              mapsUrl={e.receptionMapsUrl}
            />
          </div>
        </Reveal>

        {token && (
          <Reveal>
            <Label>Konfirmasi Kehadiran</Label>
            <RsvpForm token={token} apiBaseUrl={apiBaseUrl} />
          </Reveal>
        )}

        <footer style={{ ...darkVars, background: GREEN, textAlign: 'center', padding: '48px 24px', color: 'var(--tpl-ink)' }}>
          <div style={{ color: GOLD, display: 'inline-block' }}>
            <Emblem size={44} />
          </div>
          <p style={{ fontSize: 16, lineHeight: 1.7, margin: '16px 0' }}>
            Merupakan kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.
          </p>
          <p style={{ fontFamily: HEAD, fontSize: 14, letterSpacing: '0.2em', color: GOLD, margin: 0 }}>
            {e.groomNickName} &amp; {e.brideNickName}
          </p>
        </footer>
      </main>

      {/* SAMPUL BUKU */}
      <AnimatePresence>
        {!opened && (
          <motion.div
            key="cover"
            exit={{ rotateY: -100, opacity: 0 }}
            transition={{ duration: 1.1, ease: 'easeInOut' }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 50,
              transformOrigin: 'left center',
              transformPerspective: 1600,
              background: `radial-gradient(ellipse at 50% 30%, #17573f 0%, ${GREEN} 60%, #082a1f 100%)`,
              color: GOLD,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              padding: '0 40px',
            }}
          >
            <div style={{ position: 'absolute', inset: 14, border: `1px solid ${GOLD}`, opacity: 0.7, pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', inset: 22, border: `1px solid ${GOLD}`, opacity: 0.35, pointerEvents: 'none' }} />

            <Emblem size={96} />
            <p style={{ fontFamily: HEAD, fontSize: 11, letterSpacing: '0.4em', margin: '28px 0 22px' }}>
              UNDANGAN PERNIKAHAN
            </p>
            <h1 style={{ fontFamily: BODY, fontWeight: 400, fontSize: 54, lineHeight: 1.05, margin: 0, color: '#f1e6c6' }}>
              {e.groomNickName}
              <span style={{ display: 'block', fontSize: 26, color: GOLD, margin: '6px 0' }}>&amp;</span>
              {e.brideNickName}
            </h1>
            <p style={{ fontSize: 16, letterSpacing: '0.15em', margin: '22px 0 30px', color: '#d6dccf' }}>
              {formatDate(e.ceremonyDate)}
            </p>

            <div style={{ border: `1px solid ${GOLD}`, padding: '14px 30px', marginBottom: 30, minWidth: 200 }}>
              <p style={{ fontFamily: HEAD, fontSize: 10, letterSpacing: '0.35em', margin: '0 0 6px' }}>KEPADA Yth.</p>
              <p style={{ fontSize: 20, margin: 0, color: '#f1e6c6' }}>{guestName}</p>
            </div>

            <button
              type="button"
              onClick={open}
              style={{
                border: 'none',
                borderRadius: 999,
                padding: '13px 34px',
                fontFamily: HEAD,
                fontSize: 12,
                letterSpacing: '0.2em',
                background: `linear-gradient(135deg, ${GOLD}, #b8963e)`,
                color: GREEN,
                fontWeight: 700,
              }}
            >
              BUKA UNDANGAN
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
