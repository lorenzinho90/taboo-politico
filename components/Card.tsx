'use client';

import React from 'react';
import { Card as CardType } from '@/lib/cards';

interface CardProps {
  card: CardType;
}

export default function Card({ card }: CardProps) {
  return (
    <div className="w-full rounded-2xl overflow-hidden shadow-2xl" style={{ background: '#1a1a2e' }}>
      {/* Main word */}
      <div className="px-6 pt-8 pb-6 text-center">
        <p className="text-xs font-bold tracking-[0.3em] text-gray-400 uppercase mb-3">
          Parola da indovinare
        </p>
        <h2 className="text-4xl font-black tracking-tight text-white leading-none">
          {card.word}
        </h2>
      </div>

      {/* Divider */}
      <div className="mx-6 h-px bg-gradient-to-r from-transparent via-gray-500 to-transparent" />

      {/* Forbidden words */}
      <div className="px-6 pt-5 pb-7 space-y-3">
        <p className="text-xs font-bold tracking-[0.25em] text-gray-400 uppercase text-center mb-4">
          Parole vietate
        </p>
        {card.forbidden.map((word, i) => (
          <div
            key={i}
            className="flex items-center gap-3 bg-white/5 rounded-xl px-4 py-3"
          >
            {/* Red X icon */}
            <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center"
              style={{ background: '#CE2B37' }}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                className="w-3 h-3"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </span>
            <span className="text-lg font-bold text-gray-100 tracking-wide">{word}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
