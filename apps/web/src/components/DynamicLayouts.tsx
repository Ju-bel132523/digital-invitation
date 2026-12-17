// apps/web/src/components/DynamicLayouts.tsx
import React from 'react';

interface Member {
  fullName: string;
  nickName: string;
  fatherName: string;
  motherName: string;
  photoUrl: string;
  instagram?: string;
}

interface CoupleLayoutProps {
  variant: 'classic-centered' | 'modern-split' | 'luxury-card' | 'floral-asymmetric';
  groom: Member;
  bride: Member;
}

export const CoupleLayout: React.FC<CoupleLayoutProps> = ({ variant, groom, bride }) => {
  
  // 1. LAYOUT CLASSIC CENTERED (Untuk Elegant Luxury & Islamic)
  if (variant === 'classic-centered') {
    return (
      <div className="space-y-16 py-8 text-center">
        {/* Groom */}
        <div className="flex flex-col items-center space-y-4 max-w-md mx-auto">
          <div className="w-44 h-44 rounded-full border-4 border-[var(--theme-accent)] p-1 shadow-lg bg-[var(--theme-card)] overflow-hidden">
            <img src={groom.photoUrl} alt={groom.fullName} className="w-full h-full object-cover rounded-full" />
          </div>
          <h3 className="font-[family-name:var(--font-title)] text-2xl font-medium text-[var(--theme-primary)]">{groom.fullName}</h3>
          <p className="text-xs text-[var(--theme-text-muted)] italic leading-relaxed">
            Putra dari Bapak {groom.fatherName} <br /> & Ibu {groom.motherName}
          </p>
          {groom.instagram && (
            <a href={`https://instagram.com/${groom.instagram}`} target="_blank" rel="noreferrer" className="text-xs text-[var(--theme-primary)] hover:underline">
              📸 @{groom.instagram}
            </a>
          )}
        </div>

        {/* Ampersand Divider */}
        <div className="font-[family-name:var(--font-script)] text-4xl text-[var(--theme-accent)] my-4">&</div>

        {/* Bride */}
        <div className="flex flex-col items-center space-y-4 max-w-md mx-auto">
          <div className="w-44 h-44 rounded-full border-4 border-[var(--theme-accent)] p-1 shadow-lg bg-[var(--theme-card)] overflow-hidden">
            <img src={bride.photoUrl} alt={bride.fullName} className="w-full h-full object-cover rounded-full" />
          </div>
          <h3 className="font-[family-name:var(--font-title)] text-2xl font-medium text-[var(--theme-primary)]">{bride.fullName}</h3>
          <p className="text-xs text-[var(--theme-text-muted)] italic leading-relaxed">
            Putri dari Bapak {bride.fatherName} <br /> & Ibu {bride.motherName}
          </p>
          {bride.instagram && (
            <a href={`https://instagram.com/${bride.instagram}`} target="_blank" rel="noreferrer" className="text-xs text-[var(--theme-primary)] hover:underline">
              📸 @{bride.instagram}
            </a>
          )}
        </div>
      </div>
    );
  }

  // 2. LAYOUT MODERN SPLIT (Untuk Minimalist Modern)
  if (variant === 'modern-split') {
    return (
      <div className="grid md:grid-cols-2 gap-12 items-center py-8">
        <div className="flex flex-col md:items-end md:text-right space-y-4">
          <div className="w-full h-64 rounded-2xl overflow-hidden bg-[var(--theme-card)] shadow-md">
            <img src={groom.photoUrl} alt={groom.fullName} className="w-full h-full object-cover" />
          </div>
          <span className="text-[10px] tracking-widest text-[var(--theme-accent)] uppercase font-semibold">Mempelai Pria</span>
          <h3 className="font-[family-name:var(--font-title)] text-2xl text-[var(--theme-primary)]">{groom.fullName}</h3>
          <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
            Putra dari Bapak {groom.fatherName} & Ibu {groom.motherName}
          </p>
        </div>

        <div className="flex flex-col space-y-4">
          <div className="w-full h-64 rounded-2xl overflow-hidden bg-[var(--theme-card)] shadow-md">
            <img src={bride.photoUrl} alt={bride.fullName} className="w-full h-full object-cover" />
          </div>
          <span className="text-[10px] tracking-widest text-[var(--theme-accent)] uppercase font-semibold">Mempelai Wanita</span>
          <h3 className="font-[family-name:var(--font-title)] text-2xl text-[var(--theme-primary)]">{bride.fullName}</h3>
          <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
            Putri dari Bapak {bride.fatherName} & Ibu {bride.motherName}
          </p>
        </div>
      </div>
    );
  }

  // 3. LAYOUT LUXURY CARD (Untuk Traditional Indonesian & Luxury Dark)
  return (
    <div className="grid md:grid-cols-2 gap-8 py-8">
      <div className="bg-[var(--theme-card)] border border-[var(--theme-border)] p-6 rounded-3xl text-center space-y-4 shadow-sm hover:shadow-md transition">
        <div className="w-36 h-36 mx-auto rounded-full border-2 border-[var(--theme-primary)] overflow-hidden">
          <img src={groom.photoUrl} alt={groom.fullName} className="w-full h-full object-cover" />
        </div>
        <div>
          <h3 className="font-[family-name:var(--font-title)] text-xl text-[var(--theme-primary)]">{groom.fullName}</h3>
          <p className="text-xs text-[var(--theme-text-muted)] mt-1">Putra dari Bapak {groom.fatherName} & Ibu {groom.motherName}</p>
        </div>
      </div>

      <div className="bg-[var(--theme-card)] border border-[var(--theme-border)] p-6 rounded-3xl text-center space-y-4 shadow-sm hover:shadow-md transition">
        <div className="w-36 h-36 mx-auto rounded-full border-2 border-[var(--theme-primary)] overflow-hidden">
          <img src={bride.photoUrl} alt={bride.fullName} className="w-full h-full object-cover" />
        </div>
        <div>
          <h3 className="font-[family-name:var(--font-title)] text-xl text-[var(--theme-primary)]">{bride.fullName}</h3>
          <p className="text-xs text-[var(--theme-text-muted)] mt-1">Putri dari Bapak {bride.fatherName} & Ibu {bride.motherName}</p>
        </div>
      </div>
    </div>
  );
};
