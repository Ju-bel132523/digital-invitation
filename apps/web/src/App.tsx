import React, { useState } from 'react';
import { OpeningCover } from './components/OpeningCover';
import { ThemeEngine } from './components/ThemeEngine';
import { CoupleLayout } from './components/DynamicLayouts';
import { THEME_REGISTRY } from './components/ThemeRegistry';
import { InvitationContent } from './components/InvitationContent';
import { AudioPlayer } from './components/AudioPlayer';

export default function App() {
  const [opened, setOpened] = useState(false);
  const [themeId, setThemeId] = useState('elegant-luxury'); // default theme

  const guestName = "John Doe & Partner";
  const coupleName = "Adrian & Bianca";
  const weddingDate = "Sabtu, 12 Oktober 2024";

  const defaultEventConfig = {
    ceremonyDate: "2024-10-12T08:00:00",
    ceremonyStartTime: "08:00",
    ceremonyEndTime: "10:00",
    ceremonyLocationName: "Masjid Agung Baiturrahman",
    ceremonyAddress: "Jl. Jenderal Sudirman No. 45, Jakarta Selatan",
    ceremonyMapsUrl: "https://maps.google.com",
    receptionStartTime: "11:00",
    receptionEndTime: "14:00",
    receptionLocationName: "Grand Ballroom Hotel Mulia",
    receptionAddress: "Jl. Asia Afrika, Senayan, Jakarta Pusat",
    receptionMapsUrl: "https://maps.google.com",
    groomFullName: "Adrian Pratama, S.T.",
    groomNickName: "Adrian",
    groomFatherName: "H. Budi Pratama",
    groomMotherName: "Hj. Siti Aminah",
    groomPhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
    groomInstagram: "adrian_pratama",
    brideFullName: "Bianca Clarissa, M.B.A.",
    brideNickName: "Bianca",
    brideFatherName: "Ir. Ahmad Wijaya",
    brideMotherName: "Hj. Ratna Sari",
    bridePhoto: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
    brideInstagram: "bianca_clarissa",
    quoteText: "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.",
    quoteSource: "QS. Ar-Rum: 21"
  };

  const currentTheme = THEME_REGISTRY[themeId] || THEME_REGISTRY['elegant-luxury'];

  return (
    <>
      <OpeningCover
        guestName={guestName}
        coupleName={coupleName}
        weddingDate={weddingDate}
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
            token="guest-token-abc"
            guestName={guestName}
            coupleName={coupleName}
            eventConfig={defaultEventConfig}
            apiBaseUrl=""
          />
          <AudioPlayer audioUrl="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" />

          {/* Theme Selector Widget di Pojok Kiri Bawah (Hanya untuk preview testing template) */}
          <div className="fixed bottom-6 left-6 z-40 bg-white/90 backdrop-blur-md p-3 rounded-2xl shadow-xl border border-amber-200/50 flex flex-col gap-1.5 max-w-[200px]">
            <p className="text-[10px] font-bold text-amber-800 uppercase tracking-wider">Pilih Template (Demo):</p>
            <select
              value={themeId}
              onChange={(e) => setThemeId(e.target.value)}
              className="text-xs bg-amber-50 border border-amber-200 rounded-lg p-1.5 text-amber-950 font-medium outline-none"
            >
              {Object.keys(THEME_REGISTRY).map((key) => (
                <option key={key} value={key}>{THEME_REGISTRY[key].name}</option>
              ))}
            </select>
          </div>
        </ThemeEngine>
      )}
    </>
  );
}
