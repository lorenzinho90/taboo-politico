'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useGame } from '@/lib/gameStore';
import SetupForm from '@/components/SetupForm';

export default function SetupPage() {
  const router = useRouter();
  const { state, updateSettings, startGame } = useGame();

  const handleStart = () => {
    startGame();
    router.push('/game');
  };

  const handleBack = () => {
    router.push('/');
  };

  return (
    <div
      className="min-h-dvh flex flex-col"
      style={{ background: '#0f0f1a' }}
    >
      {/* Header */}
      <div
        className="sticky top-0 z-10 flex items-center gap-3 px-4 py-4 border-b border-white/5"
        style={{ background: '#0f0f1a' }}
      >
        <button
          onClick={handleBack}
          className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors hover:bg-white/10 active:bg-white/20 no-select"
          style={{ background: '#16213e' }}
          aria-label="Torna indietro"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <div>
          <h1 className="text-lg font-black text-white">Configura Partita</h1>
          <p className="text-xs text-gray-500">Imposta le regole del gioco</p>
        </div>
        {/* Italian flag accent */}
        <div className="ml-auto flex gap-0.5">
          <div className="w-1.5 h-6 rounded-sm" style={{ background: '#009246' }} />
          <div className="w-1.5 h-6 rounded-sm bg-white" />
          <div className="w-1.5 h-6 rounded-sm" style={{ background: '#CE2B37' }} />
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-5 py-6">
        <SetupForm settings={state.settings} onChange={updateSettings} />
      </div>

      {/* Start Button — sticky bottom */}
      <div className="sticky bottom-0 px-5 py-5 border-t border-white/5" style={{ background: '#0f0f1a' }}>
        {/* Summary */}
        <div className="flex items-center justify-between mb-4 text-xs text-gray-500">
          <span>{state.settings.team1Name} vs {state.settings.team2Name}</span>
          <span>
            {state.settings.turnDuration}s · {state.settings.pointsToWin} punti ·{' '}
            {state.settings.difficulty === 'easy' ? 'Facile' : state.settings.difficulty === 'medium' ? 'Media' : 'Difficile'}
          </span>
        </div>
        <button
          onClick={handleStart}
          className="w-full py-4 rounded-2xl text-white text-lg font-black tracking-wide shadow-2xl transition-all duration-150 active:scale-95 hover:opacity-90 no-select"
          style={{ background: 'linear-gradient(135deg, #CE2B37, #e83545)' }}
        >
          INIZIA LA PARTITA
        </button>
      </div>
    </div>
  );
}
