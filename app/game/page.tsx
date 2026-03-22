'use client';

import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useGame } from '@/lib/gameStore';
import Card from '@/components/Card';
import Timer from '@/components/Timer';
import ScoreBoard from '@/components/ScoreBoard';

export default function GamePage() {
  const router = useRouter();
  const { state, correctGuess, skipCard, endTurn, nextTurn } = useGame();
  const { settings, team1Score, team2Score, currentTeam, currentCard, skipsUsedThisTurn, phase } = state;

  // Guard: if game hasn't started, redirect home
  useEffect(() => {
    if (phase === 'idle' || phase === 'setup') {
      router.replace('/');
    }
  }, [phase, router]);

  // Guard: if game is over, go to results
  useEffect(() => {
    if (phase === 'game-over') {
      router.replace('/results');
    }
  }, [phase, router]);

  const [timerRunning, setTimerRunning] = useState(true);
  const [timerKey, setTimerKey] = useState(0); // remount timer on new turn
  const [showTurnEndModal, setShowTurnEndModal] = useState(false);
  const [lastPoints, setLastPoints] = useState<null | { team: 1 | 2; score: number }>(null);
  const justMounted = useRef(true);

  // When phase transitions to 'turn-end', show modal
  useEffect(() => {
    if (phase === 'turn-end') {
      setTimerRunning(false);
      setShowTurnEndModal(true);
    }
  }, [phase]);

  // Show flash on score change
  useEffect(() => {
    if (justMounted.current) { justMounted.current = false; return; }
    const score = currentTeam === 1 ? team1Score : team2Score;
    setLastPoints({ team: currentTeam, score });
    const t = setTimeout(() => setLastPoints(null), 800);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [team1Score, team2Score]);

  const handleTimeUp = useCallback(() => {
    setTimerRunning(false);
    endTurn();
  }, [endTurn]);

  const handleCorrect = () => {
    if (phase !== 'playing') return;
    correctGuess();
  };

  const handleSkip = () => {
    if (phase !== 'playing') return;
    const canSkip = settings.skipLimit === null || skipsUsedThisTurn < settings.skipLimit;
    if (!canSkip) return;
    skipCard();
  };

  const handleNextTurn = () => {
    setShowTurnEndModal(false);
    nextTurn();
    setTimerKey((k) => k + 1);
    setTimerRunning(true);
  };

  const canSkip = settings.skipLimit === null || skipsUsedThisTurn < settings.skipLimit;
  const activeTeamName = currentTeam === 1 ? settings.team1Name : settings.team2Name;
  const activeTeamColor = currentTeam === 1 ? '#CE2B37' : '#009246';

  const skipsDisplay =
    settings.skipLimit === null
      ? `${skipsUsedThisTurn} usati (illimitati)`
      : `${settings.skipLimit - skipsUsedThisTurn} / ${settings.skipLimit} rimanenti`;

  if (!currentCard) return null;

  return (
    <div className="min-h-dvh flex flex-col pb-6" style={{ background: '#0f0f1a' }}>
      {/* Score header */}
      <div className="sticky top-0 z-10 px-4 pt-4 pb-3" style={{ background: '#0f0f1a' }}>
        <ScoreBoard
          team1Name={settings.team1Name}
          team2Name={settings.team2Name}
          team1Score={team1Score}
          team2Score={team2Score}
          currentTeam={currentTeam}
          pointsToWin={settings.pointsToWin}
        />
      </div>

      {/* Active team banner */}
      <div
        className="mx-4 mt-1 mb-3 rounded-xl py-2 px-4 flex items-center justify-between"
        style={{ background: `${activeTeamColor}22`, borderLeft: `4px solid ${activeTeamColor}` }}
      >
        <div>
          <p className="text-xs text-gray-400 font-semibold tracking-wider uppercase">Turno di</p>
          <p className="text-base font-black text-white">{activeTeamName}</p>
        </div>
        <Timer
          key={timerKey}
          duration={settings.turnDuration}
          running={timerRunning}
          onTimeUp={handleTimeUp}
        />
      </div>

      {/* Card */}
      <div className="px-4 flex-1">
        {currentCard && <Card card={currentCard} />}
      </div>

      {/* Skip info */}
      <div className="px-4 mt-3 text-center">
        <p className="text-xs text-gray-500 font-medium">
          Skip: {skipsDisplay}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="px-4 mt-4 flex gap-3">
        {/* Skip button */}
        <button
          onClick={handleSkip}
          disabled={!canSkip || phase !== 'playing'}
          className={`flex-1 py-4 rounded-2xl text-sm font-black tracking-wide transition-all duration-150 no-select flex items-center justify-center gap-2 ${
            canSkip && phase === 'playing'
              ? 'text-white active:scale-95 hover:opacity-90'
              : 'text-gray-600 cursor-not-allowed'
          }`}
          style={{
            background: canSkip && phase === 'playing' ? '#2a2a3e' : '#1a1a2a',
            border: '2px solid',
            borderColor: canSkip && phase === 'playing' ? '#ffffff22' : '#ffffff08',
          }}
          aria-label="Salta carta"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="w-4 h-4">
            <polyline points="9 18 15 12 9 6" />
            <polyline points="15 18 21 12 15 6" />
          </svg>
          SKIP
        </button>

        {/* Correct button */}
        <button
          onClick={handleCorrect}
          disabled={phase !== 'playing'}
          className={`flex-[2] py-4 rounded-2xl text-lg font-black tracking-wide shadow-xl transition-all duration-150 no-select flex items-center justify-center gap-2 ${
            phase === 'playing'
              ? 'text-white active:scale-95 hover:opacity-90'
              : 'text-gray-600 cursor-not-allowed'
          }`}
          style={{
            background: phase === 'playing'
              ? 'linear-gradient(135deg, #009246, #00b856)'
              : '#1a1a2a',
          }}
          aria-label="Punto"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          PUNTO
        </button>
      </div>

      {/* Score flash */}
      {lastPoints && (
        <div
          className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-6xl font-black pointer-events-none z-50 animate-ping opacity-75"
          style={{ color: lastPoints.team === 1 ? '#CE2B37' : '#009246' }}
        >
          +1
        </div>
      )}

      {/* Turn End Modal */}
      {showTurnEndModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center p-4" style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)' }}>
          <div
            className="w-full max-w-[430px] rounded-3xl p-6 shadow-2xl"
            style={{ background: '#16213e' }}
          >
            <div className="text-center mb-6">
              <div className="text-5xl mb-3">⏰</div>
              <h2 className="text-2xl font-black text-white">Fine Turno!</h2>
              <p className="text-gray-400 mt-1 text-sm">
                Passare il dispositivo a{' '}
                <span className="font-bold text-white">
                  {currentTeam === 1 ? settings.team2Name : settings.team1Name}
                </span>
              </p>
            </div>

            {/* Mini scoreboard */}
            <div className="flex gap-3 mb-6">
              <div
                className="flex-1 rounded-xl p-3 text-center"
                style={{ background: currentTeam === 1 ? '#CE2B3722' : '#1a1a2e' }}
              >
                <p className="text-xs text-gray-400 truncate">{settings.team1Name}</p>
                <p className="text-3xl font-black text-white">{team1Score}</p>
              </div>
              <div className="flex items-center text-gray-600 font-bold text-lg">–</div>
              <div
                className="flex-1 rounded-xl p-3 text-center"
                style={{ background: currentTeam === 2 ? '#00924622' : '#1a1a2e' }}
              >
                <p className="text-xs text-gray-400 truncate">{settings.team2Name}</p>
                <p className="text-3xl font-black text-white">{team2Score}</p>
              </div>
            </div>

            <button
              onClick={handleNextTurn}
              className="w-full py-4 rounded-2xl text-white font-black text-lg tracking-wide active:scale-95 transition-all no-select"
              style={{
                background: `linear-gradient(135deg, ${currentTeam === 1 ? '#009246' : '#CE2B37'}, ${currentTeam === 1 ? '#00b856' : '#e83545'})`,
              }}
            >
              TURNO DI {(currentTeam === 1 ? settings.team2Name : settings.team1Name).toUpperCase()}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
