import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface OpeningCoverProps {
  guestName: string;
  coupleName: string;
  weddingDate: string;
  onOpen: () => void;
  themeColors: {
    primary: string;
    secondary: string;
    bg: string;
  };
}

export const OpeningCover: React.FC<OpeningCoverProps> = ({
  guestName,
  coupleName,
  weddingDate,
  onOpen,
  themeColors,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    setTimeout(() => {
      onOpen();
    }, 1000);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: '-100vh' }}
          transition={{ duration: 1.0, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between p-6 text-center select-none overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${themeColors.bg} 0%, #FFFDF9 100%)`,
          }}
        >
          <div className="mt-8 z-10">
            <span className="text-xs tracking-[0.3em] uppercase text-gray-500 font-medium">
              THE WEDDING OF
            </span>
            <div className="w-16 h-[1px] mx-auto my-3 bg-amber-500 opacity-60" />
          </div>

          <div className="flex flex-col items-center justify-center z-10 my-auto">
            <motion.h1
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 1 }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl text-amber-800 italic leading-relaxed"
            >
              {coupleName}
            </motion.h1>
            <p className="text-sm md:text-base text-gray-500 font-serif mt-4 tracking-wider">
              {weddingDate}
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="w-full max-w-md bg-white/80 backdrop-blur-md border border-amber-200/40 rounded-2xl p-6 shadow-xl z-10 mb-8"
          >
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Kepada Yth.</p>
            <p className="text-xs text-gray-500 mb-2">Bapak/Ibu/Saudara/i</p>
            <h3 className="text-xl md:text-2xl font-serif text-amber-900 font-semibold mb-2">
              {guestName || 'Tamu Undangan'}
            </h3>
            <p className="text-xs text-gray-400 mb-6 italic">
              Anda diundang ke acara pernikahan kami
            </p>

            <button
              onClick={handleOpenInvitation}
              className="w-full py-3 px-6 rounded-xl font-medium tracking-wider text-sm text-white shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
              style={{
                background: `linear-gradient(135deg, ${themeColors.primary} 0%, #B38F24 100%)`,
              }}
            >
              BUKA UNDANGAN
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
