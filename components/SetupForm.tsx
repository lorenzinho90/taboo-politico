'use client';

import React from 'react';
import { GameSettings } from '@/lib/gameStore';

interface SetupFormProps {
  settings: GameSettings;
  onChange: (s: Partial<GameSettings>) => void;
}

const DURATIONS: { label: string; value: number }[] = [
  { label: '30s', value: 30 },
  { label: '1 min', value: 60 },
  { label: '2 min', value: 120 },
  { label: '3 min', value: 180 },
  { label: '5 min', value: 300 },
];

const SKIP_LIMITS: { label: string; value: number | null }[] = [
  { label: '0', value: 0 },
  { label: '5', value: 5 },
  { label: '10', value: 10 },
  { label: '15', value: 15 },
  { label: 'Illimitati', value: null },
];

const POINTS_TO_WIN: { label: string; value: number }[] = [
  { label: '10', value: 10 },
  { label: '20', value: 20 },
  { label: '30', value: 30 },
  { label: '50', value: 50 },
  { label: '100', value: 100 },
];

const DIFFICULTIES: { label: string; value: GameSettings['difficulty']; emoji: string }[] = [
  { label: 'Facile', value: 'easy', emoji: '😊' },
  { label: 'Media', value: 'medium', emoji: '🤔' },
  { label: 'Difficile', value: 'hard', emoji: '🔥' },
];

function OptionGroup<T>({
  label,
  options,
  value,
  onChange,
  activeColor,
}: {
  label: string;
  options: { label: string; value: T }[];
  value: T;
  onChange: (v: T) => void;
  activeColor?: string;
}) {
  return (
    <div>
      <p className="text-xs font-bold tracking-widest uppercase text-gray-400 mb-2">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const isActive = opt.value === value;
          return (
            <button
              key={String(opt.value)}
              type="button"
              onClick={() => onChange(opt.value)}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all duration-150 border-2 ${
                isActive
                  ? 'text-white border-transparent shadow-lg scale-105'
                  : 'text-gray-400 border-white/10 bg-white/5 hover:bg-white/10 hover:text-white'
              }`}
              style={isActive ? { background: activeColor || '#009246', borderColor: 'transparent' } : {}}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function SetupForm({ settings, onChange }: SetupFormProps) {
  return (
    <div className="space-y-7">
      {/* Team Names */}
      <div className="space-y-4">
        <p className="text-xs font-bold tracking-widest uppercase text-gray-400">Nomi delle Squadre</p>

        <div className="space-y-1">
          <label className="text-xs text-gray-500 font-semibold">Squadra 1</label>
          <input
            type="text"
            value={settings.team1Name}
            onChange={(e) => onChange({ team1Name: e.target.value || 'Squadra Rossa' })}
            placeholder="Squadra Rossa"
            className="w-full px-4 py-3 rounded-xl text-white font-semibold text-sm outline-none border-2 border-white/10 focus:border-italy-red transition-colors"
            style={{ background: '#16213e' }}
            maxLength={24}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-gray-500 font-semibold">Squadra 2</label>
          <input
            type="text"
            value={settings.team2Name}
            onChange={(e) => onChange({ team2Name: e.target.value || 'Squadra Verde' })}
            placeholder="Squadra Verde"
            className="w-full px-4 py-3 rounded-xl text-white font-semibold text-sm outline-none border-2 border-white/10 focus:border-italy-green transition-colors"
            style={{ background: '#16213e' }}
            maxLength={24}
          />
        </div>
      </div>

      {/* Difficulty */}
      <div>
        <p className="text-xs font-bold tracking-widest uppercase text-gray-400 mb-2">Difficoltà</p>
        <div className="flex gap-2">
          {DIFFICULTIES.map((d) => {
            const isActive = settings.difficulty === d.value;
            const colors: Record<string, string> = {
              easy: '#009246',
              medium: '#FACC15',
              hard: '#CE2B37',
            };
            return (
              <button
                key={d.value}
                type="button"
                onClick={() => onChange({ difficulty: d.value })}
                className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all duration-150 border-2 flex flex-col items-center gap-1 ${
                  isActive
                    ? 'text-white border-transparent scale-105 shadow-lg'
                    : 'text-gray-400 border-white/10 bg-white/5 hover:bg-white/10'
                }`}
                style={isActive ? { background: colors[d.value] } : {}}
              >
                <span className="text-lg">{d.emoji}</span>
                <span>{d.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Turn Duration */}
      <OptionGroup
        label="Durata Turno"
        options={DURATIONS}
        value={settings.turnDuration}
        onChange={(v) => onChange({ turnDuration: v })}
        activeColor="#009246"
      />

      {/* Skip Limit */}
      <OptionGroup
        label="Limite Skip per Turno"
        options={SKIP_LIMITS}
        value={settings.skipLimit}
        onChange={(v) => onChange({ skipLimit: v })}
        activeColor="#CE2B37"
      />

      {/* Points to Win */}
      <OptionGroup
        label="Punti per Vincere"
        options={POINTS_TO_WIN}
        value={settings.pointsToWin}
        onChange={(v) => onChange({ pointsToWin: v })}
        activeColor="#16213e"
      />
    </div>
  );
}
