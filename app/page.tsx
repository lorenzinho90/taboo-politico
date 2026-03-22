'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useGame } from '@/lib/gameStore';

export default function HomePage() {
  const router = useRouter();
  const { resetGame } = useGame();

  const handleNewGame = () => {
    resetGame();
    router.push('/setup');
  };

  return (
    <div className="min-h-dvh flex flex-col items-center justify-between px-6 py-12" style={{ background: '#0f0f1a' }}>
      {/* Top spacer */}
      <div />

      {/* Hero */}
      <div className="flex flex-col items-center gap-8 w-full">
        {/* Italian flag stripe */}
        <div className="flex w-32 h-2 rounded-full overflow-hidden shadow-lg">
          <div className="flex-1" style={{ background: '#009246' }} />
          <div className="flex-1 bg-white" />
          <div className="flex-1" style={{ background: '#CE2B37' }} />
        </div>

        {/* Title */}
        <div className="text-center">
          <h1 className="text-6xl font-black tracking-tight leading-none">
            <span style={{ color: '#009246' }}>TABOO</span>
            <br />
            <span className="text-white">POLI</span>
            <span style={{ color: '#CE2B37' }}>TICO</span>
          </h1>
          <p className="mt-4 text-gray-400 text-sm font-medium leading-relaxed max-w-xs mx-auto">
            Il gioco delle parole proibite<br />sulla politica italiana
          </p>
        </div>

        {/* Decorative cards preview */}
        <div className="relative w-full h-32 mt-2">
          {/* Card shadow stack */}
          {[10, 5, 0].map((offset, i) => (
            <div
              key={i}
              className="absolute left-1/2 rounded-xl shadow-xl"
              style={{
                width: 200 - i * 12,
                height: 100,
                top: offset,
                transform: `translateX(-50%) rotate(${(i - 1) * 4}deg)`,
                background: i === 0 ? '#1a1a2e' : i === 1 ? '#16213e' : '#0f0f24',
                opacity: 1 - i * 0.15,
                zIndex: 3 - i,
              }}
            >
              {i === 0 && (
                <div className="h-full flex flex-col items-center justify-center gap-1">
                  <div className="w-16 h-3 bg-white/20 rounded-full" />
                  <div className="w-10 h-2 bg-white/10 rounded-full mt-1" />
                  <div className="w-10 h-2 bg-white/10 rounded-full" />
                  <div className="w-10 h-2 bg-white/10 rounded-full" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <button
          onClick={handleNewGame}
          className="w-full py-5 rounded-2xl text-white text-xl font-black tracking-wide shadow-2xl transition-all duration-150 active:scale-95 hover:opacity-90 no-select"
          style={{ background: 'linear-gradient(135deg, #009246, #00b856)' }}
        >
          NUOVA PARTITA
        </button>
      </div>

      {/* Footer */}
      <p className="text-gray-600 text-xs text-center">
        Parole proibite · Politica Italiana
      </p>
    </div>
  );
}
