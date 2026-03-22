'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useGame } from '@/lib/gameStore';

const CONFETTI_EMOJIS = ['🎉', '🏆', '⭐', '🎊', '🥇', '🎖️'];

export default function ResultsPage() {
  const router = useRouter();
  const { state, startGame, resetGame } = useGame();
  const { settings, team1Score, team2Score, winner, phase } = state;

  // Guard: if no game has been played, redirect home
  useEffect(() => {
    if (phase !== 'game-over') {
      router.replace('/');
    }
  }, [phase, router]);

  const winnerName = winner === 1 ? settings.team1Name : settings.team2Name;
  const loserName = winner === 1 ? settings.team2Name : settings.team1Name;
  const winnerScore = winner === 1 ? team1Score : team2Score;
  const loserScore = winner === 1 ? team2Score : team1Score;
  const winnerColor = winner === 1 ? '#CE2B37' : '#009246';

  const handleRematch = () => {
    startGame(); // same settings, fresh scores
    router.push('/game');
  };

  const handleNewGame = () => {
    resetGame();
    router.push('/');
  };

  if (phase !== 'game-over') return null;

  return (
    <div className="min-h-dvh flex flex-col px-5 py-10" style={{ background: '#0f0f1a' }}>
      {/* Decorative top */}
      <div className="flex justify-center gap-3 text-4xl mb-6 animate-bounce">
        {CONFETTI_EMOJIS.slice(0, 3).map((e, i) => (
          <span key={i}>{e}</span>
        ))}
      </div>

      {/* Winner announcement */}
      <div
        className="rounded-3xl p-7 text-center shadow-2xl mb-6"
        style={{
          background: '#16213e',
          border: `2px solid ${winnerColor}44`,
        }}
      >
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-gray-400 mb-2">Vincitore</p>

        <div
          className="text-5xl font-black leading-tight break-words mb-3"
          style={{ color: winnerColor }}
        >
          {winnerName.toUpperCase()}
        </div>

        <div className="flex items-end justify-center gap-4 mt-2">
          <div>
            <p className="text-7xl font-black text-white">{winnerScore}</p>
            <p className="text-xs text-gray-500">punti</p>
          </div>
          <p className="text-3xl text-gray-600 pb-3">–</p>
          <div>
            <p className="text-4xl font-black text-gray-500">{loserScore}</p>
            <p className="text-xs text-gray-600">{loserName}</p>
          </div>
        </div>

        {/* Trophy */}
        <div className="text-6xl mt-4">🏆</div>
      </div>

      {/* Scores table */}
      <div className="rounded-2xl overflow-hidden mb-8" style={{ background: '#16213e' }}>
        <div className="px-5 py-3 border-b border-white/5">
          <p className="text-xs font-bold tracking-widest uppercase text-gray-400">Punteggio Finale</p>
        </div>

        {/* Team 1 row */}
        <div className="px-5 py-4 flex items-center gap-4 border-b border-white/5">
          <div
            className="w-3 h-3 rounded-full flex-shrink-0"
            style={{ background: '#CE2B37' }}
          />
          <span className="flex-1 text-white font-semibold truncate">{settings.team1Name}</span>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black text-white">{team1Score}</span>
            {team1Score >= settings.pointsToWin && (
              <span className="text-yellow-400 text-sm">👑</span>
            )}
          </div>
        </div>

        {/* Team 2 row */}
        <div className="px-5 py-4 flex items-center gap-4">
          <div
            className="w-3 h-3 rounded-full flex-shrink-0"
            style={{ background: '#009246' }}
          />
          <span className="flex-1 text-white font-semibold truncate">{settings.team2Name}</span>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black text-white">{team2Score}</span>
            {team2Score >= settings.pointsToWin && (
              <span className="text-yellow-400 text-sm">👑</span>
            )}
          </div>
        </div>
      </div>

      {/* Settings recap */}
      <div className="flex flex-wrap gap-2 justify-center mb-8">
        {[
          {
            label: settings.difficulty === 'easy' ? 'Facile' : settings.difficulty === 'medium' ? 'Media' : 'Difficile',
          },
          { label: `${settings.turnDuration}s/turno` },
          {
            label: settings.skipLimit === null ? 'Skip illimitati' : `${settings.skipLimit} skip/turno`,
          },
          { label: `Obiettivo: ${settings.pointsToWin} pt` },
        ].map((tag) => (
          <span
            key={tag.label}
            className="px-3 py-1 rounded-full text-xs font-semibold text-gray-400"
            style={{ background: '#16213e' }}
          >
            {tag.label}
          </span>
        ))}
      </div>

      {/* Action buttons */}
      <div className="space-y-3 mt-auto">
        <button
          onClick={handleRematch}
          className="w-full py-4 rounded-2xl text-white text-lg font-black tracking-wide shadow-xl transition-all duration-150 active:scale-95 hover:opacity-90 no-select"
          style={{ background: 'linear-gradient(135deg, #CE2B37, #e83545)' }}
        >
          RIVINCITA
        </button>
        <button
          onClick={handleNewGame}
          className="w-full py-4 rounded-2xl text-white text-base font-bold tracking-wide transition-all duration-150 active:scale-95 hover:bg-white/10 no-select"
          style={{ background: '#16213e' }}
        >
          NUOVA PARTITA
        </button>
      </div>
    </div>
  );
}
