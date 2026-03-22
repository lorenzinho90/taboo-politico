'use client';

import React from 'react';

interface ScoreBoardProps {
  team1Name: string;
  team2Name: string;
  team1Score: number;
  team2Score: number;
  currentTeam: 1 | 2;
  pointsToWin: number;
}

export default function ScoreBoard({
  team1Name,
  team2Name,
  team1Score,
  team2Score,
  currentTeam,
  pointsToWin,
}: ScoreBoardProps) {
  return (
    <div className="w-full flex items-stretch rounded-xl overflow-hidden shadow-lg" style={{ background: '#16213e' }}>
      {/* Team 1 */}
      <div
        className={`flex-1 flex flex-col items-center py-3 px-2 transition-all duration-300 ${
          currentTeam === 1 ? 'opacity-100' : 'opacity-50'
        }`}
      >
        {currentTeam === 1 && (
          <span className="text-[10px] font-bold tracking-widest uppercase mb-0.5" style={{ color: '#CE2B37' }}>
            ▶ Turno
          </span>
        )}
        <span className="text-xs font-semibold text-gray-300 truncate max-w-full">{team1Name}</span>
        <span className="text-3xl font-black text-white mt-0.5">{team1Score}</span>
        {/* Progress bar */}
        <div className="w-full mt-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${Math.min(100, (team1Score / pointsToWin) * 100)}%`,
              background: '#CE2B37',
            }}
          />
        </div>
        <span className="text-[10px] text-gray-500 mt-0.5">{team1Score}/{pointsToWin}</span>
      </div>

      {/* Divider */}
      <div className="w-px bg-white/10 my-2" />

      {/* Team 2 */}
      <div
        className={`flex-1 flex flex-col items-center py-3 px-2 transition-all duration-300 ${
          currentTeam === 2 ? 'opacity-100' : 'opacity-50'
        }`}
      >
        {currentTeam === 2 && (
          <span className="text-[10px] font-bold tracking-widest uppercase mb-0.5" style={{ color: '#009246' }}>
            ▶ Turno
          </span>
        )}
        <span className="text-xs font-semibold text-gray-300 truncate max-w-full">{team2Name}</span>
        <span className="text-3xl font-black text-white mt-0.5">{team2Score}</span>
        {/* Progress bar */}
        <div className="w-full mt-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${Math.min(100, (team2Score / pointsToWin) * 100)}%`,
              background: '#009246',
            }}
          />
        </div>
        <span className="text-[10px] text-gray-500 mt-0.5">{team2Score}/{pointsToWin}</span>
      </div>
    </div>
  );
}
