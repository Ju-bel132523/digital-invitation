import { useEffect, useState } from 'react';
import { OpeningCover } from './components/OpeningCover';
import { ThemeEngine } from './components/ThemeEngine';
import { THEME_REGISTRY } from './components/ThemeRegistry';
import { InvitationContent } from './components/InvitationContent';
import type { EventConfig } from './components/InvitationContent';
import { AudioPlayer } from './components/AudioPlayer';
import { TEMPLATES } from './templates';

interface InvitationData {
  success: boolean;
  error?: string;
  coupleName: string;
  themeId: string;
  audioUrl: string | null;
  guest: { name: string; token: string } | null;
  eventConfig: EventConfig;
}

function parseUrl() {
  const parts = window.location.pathname.split('/').filter(Boolean);
  if (parts[0] !== 'i' || !parts[1]) return null;
  const params = new URLSearchParams(window.location.search);
  return {
    slug: decodeURIComponent(parts[1]),
    token: parts[2] ? decodeURIComponent(parts[2]) : undefined,
    guestFromQuery: params.get('to'),
    themeOverride: params.get('theme'),
  };
}

function formatDate(value: string) {
  const d = new Date(value);
  if (isNaN(d.getTime())) return value;
  return d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

const Message = ({ text }: { text: string }) => (
  <div className="min-h-screen flex items-center justify-center p-8 text-center text-sm text-gray-600">
    {text}
  </div>
);

export default function App() {
  const route = parseUrl();
  const [opened, setOpened] = useState(false);
  const [data, setData] = useState<InvitationData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!route) return;
    const query = route.token ? `?token=${encodeURIComponent(route.token)}` : '';
    fetch(`/api/invitation/${encodeURIComponent(route.slug)}${query}`)
      .then((res) => res.json())
      .then((json: InvitationData) => {
        if (json.success) setData(json);
        else setError(json.error || 'Undangan tidak ditemukan');
      })
      .catch(() => setError('Gagal memuat undangan. Coba lagi.'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!route) return <Message text="Buka undangan lewat link yang dikirim kepada Anda." />;
  if (error) return <Message text={error} />;
  if (!data) return <Message text="Memuat undangan..." />;

  const known = (id: string) => !!(THEME_REGISTRY[id] || TEMPLATES[id]);
  const themeId = route.themeOverride && known(route.themeOverride) ? route.themeOverride : data.themeId;
  const guestName = data.guest?.name || route.guestFromQuery || 'Tamu Undangan';

  // Template baru (satu file per template)
  const Template = TEMPLATES[themeId];
  if (Template) {
    return (
      <>
        <Template
          coupleName={data.coupleName}
          guestName={guestName}
          token={data.guest?.token}
          eventConfig={data.eventConfig}
          apiBaseUrl=""
          onOpen={() => setOpened(true)}
        />
        {opened && data.audioUrl && <AudioPlayer audioUrl={data.audioUrl} />}
      </>
    );
  }

  // Tema lama (ThemeRegistry)
  const currentTheme = THEME_REGISTRY[themeId] || THEME_REGISTRY['elegant-luxury'];

  return (
    <>
      <OpeningCover
        guestName={guestName}
        coupleName={data.coupleName}
        weddingDate={formatDate(data.eventConfig.ceremonyDate)}
        onOpen={() => setOpened(true)}
        themeColors={{
          primary: currentTheme.colors.primary,
          secondary: currentTheme.colors.secondary,
          bg: currentTheme.colors.bg,
        }}
      />

      {opened && (
        <ThemeEngine themeId={themeId}>
          <InvitationContent
            token={data.guest?.token}
            guestName={guestName}
            coupleName={data.coupleName}
            eventConfig={data.eventConfig}
            apiBaseUrl=""
            layoutVariant={currentTheme.layoutVariant}
          />
          {data.audioUrl && <AudioPlayer audioUrl={data.audioUrl} />}
        </ThemeEngine>
      )}
    </>
  );
}
