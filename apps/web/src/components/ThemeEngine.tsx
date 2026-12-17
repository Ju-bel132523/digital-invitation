// apps/web/src/components/ThemeEngine.tsx
import React, { useEffect, useState } from 'react';
import { THEME_REGISTRY, ThemeConfig } from './ThemeRegistry';

interface ThemeEngineProps {
  themeId: string;
  children: React.ReactNode;
}

export const ThemeEngine: React.FC<ThemeEngineProps> = ({ themeId, children }) => {
  const config = THEME_REGISTRY[themeId] || THEME_REGISTRY['elegant-luxury'];
  const [particles, setParticles] = useState<{ id: number; left: number; delay: number; duration: number; size: number }[]>([]);

  // 1. Injeksi CSS variables ke DOM root atau wrapper
  const themeStyles = {
    '--theme-primary': config.colors.primary,
    '--theme-primary-hover': config.colors.primaryHover,
    '--theme-secondary': config.colors.secondary,
    '--theme-bg': config.colors.bg,
    '--theme-card': config.colors.bgCard,
    '--theme-text': config.colors.textMain,
    '--theme-text-muted': config.colors.textMuted,
    '--theme-accent': config.colors.accent,
    '--theme-border': config.colors.border,
    '--font-title': config.fontTitle,
    '--font-script': config.fontScript,
    '--font-body': config.fontBody,
  } as React.CSSProperties;

  // 2. Buat partikel animasi mengambang (Floating Effect)
  useEffect(() => {
    if (config.ornaments.floatingType === 'none') {
      setParticles([]);
      return;
    }

    const generated = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // persentase layar
      delay: Math.random() * 8, // tunda mulai
      duration: 8 + Math.random() * 10, // durasi melayang
      size: 10 + Math.random() * 15, // ukuran piksel
    }));

    setParticles(generated);
  }, [config.ornaments.floatingType]);

  // Render partikel berdasarkan tipe tema
  const renderParticle = (type: string) => {
    switch (type) {
      case 'petal':
        return <span className="text-pink-300 opacity-60">🌸</span>;
      case 'leaf':
        return <span className="text-emerald-700 opacity-40">🍃</span>;
      case 'sparkle':
        return <span className="text-amber-400 opacity-70">✨</span>;
      case 'gold-dust':
        return <span className="w-2 h-2 rounded-full bg-amber-400/50 shadow-[0_0_8px_rgba(212,175,55,0.8)] block"></span>;
      default:
        return null;
    }
  };

  return (
    <div style={themeStyles} className="relative min-h-screen text-[var(--theme-text)] bg-[var(--theme-bg)] font-[family-name:var(--font-body)] overflow-x-hidden selection:bg-[var(--theme-accent)]/20">
      
      {/* 3. Floating Animation Layer */}
      {config.ornaments.floatingType !== 'none' && (
        <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
          {particles.map((p) => (
            <div
              key={p.id}
              className="absolute animate-float animate-spin-slow top-[-40px]"
              style={{
                left: `${p.left}%`,
                animationDelay: `${p.delay}s`,
                animationDuration: `${p.duration}s`,
                animationIterationCount: 'infinite',
                animationTimingFunction: 'linear',
                fontSize: `${p.size}px`,
              }}
            >
              {renderParticle(config.ornaments.floatingType)}
            </div>
          ))}
        </div>
      )}

      {/* Style Animasi Partikel di Sini */}
      <style>{`
        @keyframes float {
          0% {
            transform: translateY(0vh) translateX(0px) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.8;
          }
          90% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(105vh) translateX(30px) rotate(360deg);
            opacity: 0;
          }
        }
        .animate-float {
          animation-name: float;
        }
        @keyframes spinSlow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spinSlow 20s linear infinite;
        }
      `}</style>

      {/* Konten Utama */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};
