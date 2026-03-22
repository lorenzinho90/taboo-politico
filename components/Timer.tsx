'use client';

import React, { useEffect, useRef, useState } from 'react';

interface TimerProps {
  duration: number; // seconds
  running: boolean;
  onTimeUp: () => void;
  onTick?: (remaining: number) => void;
}

export default function Timer({ duration, running, onTimeUp, onTick }: TimerProps) {
  const [remaining, setRemaining] = useState(duration);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const onTimeUpRef = useRef(onTimeUp);
  const onTickRef = useRef(onTick);

  // Keep refs fresh
  useEffect(() => { onTimeUpRef.current = onTimeUp; }, [onTimeUp]);
  useEffect(() => { onTickRef.current = onTick; }, [onTick]);

  // Reset when duration changes
  useEffect(() => {
    setRemaining(duration);
  }, [duration]);

  useEffect(() => {
    if (!running) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    intervalRef.current = setInterval(() => {
      setRemaining((prev) => {
        const next = prev - 1;
        onTickRef.current?.(next);
        if (next <= 0) {
          clearInterval(intervalRef.current!);
          // Defer to avoid state update during render
          setTimeout(() => onTimeUpRef.current(), 0);
          return 0;
        }
        return next;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running]);

  const pct = remaining / duration;

  // Color logic
  let colorClass = 'text-green-400';
  let ringColor = '#009246';
  if (pct <= 0.5 && pct > 0.2) {
    colorClass = 'text-yellow-400';
    ringColor = '#FACC15';
  } else if (pct <= 0.2) {
    colorClass = 'text-red-400';
    ringColor = '#CE2B37';
  }

  // SVG ring
  const size = 96;
  const strokeWidth = 7;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - pct);

  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;
  const label =
    duration >= 60
      ? `${minutes}:${String(seconds).padStart(2, '0')}`
      : `${remaining}s`;

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative" style={{ width: size, height: size }}>
        {/* Background ring */}
        <svg width={size} height={size} className="rotate-[-90deg]">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={ringColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 0.9s linear, stroke 0.3s' }}
          />
        </svg>
        {/* Number inside */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`text-2xl font-black tabular-nums ${colorClass} ${remaining <= 10 && remaining > 0 ? 'animate-pulse' : ''}`}>
            {label}
          </span>
        </div>
      </div>
    </div>
  );
}
