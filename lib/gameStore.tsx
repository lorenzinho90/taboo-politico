'use client';

import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { Card, Difficulty, getCardsByDifficulty, shuffleCards } from './cards';

// ── Types ──────────────────────────────────────────────────────────────────

export interface GameSettings {
  team1Name: string;
  team2Name: string;
  difficulty: Difficulty;
  turnDuration: number; // seconds
  skipLimit: number | null; // null = unlimited
  pointsToWin: number;
}

export interface GameState {
  settings: GameSettings;
  team1Score: number;
  team2Score: number;
  currentTeam: 1 | 2;
  cardDeck: Card[];        // shuffled deck for this game
  currentCardIndex: number;
  currentCard: Card | null;
  skipsUsedThisTurn: number;
  phase: 'idle' | 'setup' | 'playing' | 'turn-end' | 'game-over';
  winner: 1 | 2 | null;
}

const defaultSettings: GameSettings = {
  team1Name: 'Squadra Rossa',
  team2Name: 'Squadra Verde',
  difficulty: 'easy',
  turnDuration: 60,
  skipLimit: 5,
  pointsToWin: 20,
};

const initialState: GameState = {
  settings: defaultSettings,
  team1Score: 0,
  team2Score: 0,
  currentTeam: 1,
  cardDeck: [],
  currentCardIndex: 0,
  currentCard: null,
  skipsUsedThisTurn: 0,
  phase: 'idle',
  winner: null,
};

// ── Actions ────────────────────────────────────────────────────────────────

type Action =
  | { type: 'UPDATE_SETTINGS'; payload: Partial<GameSettings> }
  | { type: 'START_GAME' }
  | { type: 'START_TURN' }
  | { type: 'CORRECT_GUESS' }
  | { type: 'SKIP_CARD' }
  | { type: 'END_TURN' }
  | { type: 'NEXT_TURN' }
  | { type: 'RESET_GAME' }
  | { type: 'LOAD_STATE'; payload: GameState };

// ── Reducer ────────────────────────────────────────────────────────────────

function nextCard(state: GameState): Partial<GameState> {
  const nextIndex = state.currentCardIndex + 1;
  if (nextIndex >= state.cardDeck.length) {
    // Reshuffle if we've run out
    const newDeck = shuffleCards(getCardsByDifficulty(state.settings.difficulty));
    return {
      cardDeck: newDeck,
      currentCardIndex: 0,
      currentCard: newDeck[0] ?? null,
    };
  }
  return {
    currentCardIndex: nextIndex,
    currentCard: state.cardDeck[nextIndex] ?? null,
  };
}

function checkWinner(state: GameState, team1Score: number, team2Score: number): 1 | 2 | null {
  if (team1Score >= state.settings.pointsToWin) return 1;
  if (team2Score >= state.settings.pointsToWin) return 2;
  return null;
}

function gameReducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'LOAD_STATE':
      return action.payload;

    case 'UPDATE_SETTINGS':
      return {
        ...state,
        settings: { ...state.settings, ...action.payload },
      };

    case 'START_GAME': {
      const deck = shuffleCards(getCardsByDifficulty(state.settings.difficulty));
      return {
        ...state,
        team1Score: 0,
        team2Score: 0,
        currentTeam: 1,
        cardDeck: deck,
        currentCardIndex: 0,
        currentCard: deck[0] ?? null,
        skipsUsedThisTurn: 0,
        phase: 'playing',
        winner: null,
      };
    }

    case 'START_TURN':
      return {
        ...state,
        skipsUsedThisTurn: 0,
        phase: 'playing',
      };

    case 'CORRECT_GUESS': {
      const team1Score = state.currentTeam === 1 ? state.team1Score + 1 : state.team1Score;
      const team2Score = state.currentTeam === 2 ? state.team2Score + 1 : state.team2Score;
      const winner = checkWinner(state, team1Score, team2Score);
      return {
        ...state,
        team1Score,
        team2Score,
        ...nextCard(state),
        phase: winner ? 'game-over' : 'playing',
        winner,
      };
    }

    case 'SKIP_CARD': {
      const skipLimit = state.settings.skipLimit;
      const canSkip = skipLimit === null || state.skipsUsedThisTurn < skipLimit;
      if (!canSkip) return state;
      return {
        ...state,
        skipsUsedThisTurn: state.skipsUsedThisTurn + 1,
        ...nextCard(state),
      };
    }

    case 'END_TURN':
      return {
        ...state,
        phase: 'turn-end',
      };

    case 'NEXT_TURN':
      return {
        ...state,
        currentTeam: state.currentTeam === 1 ? 2 : 1,
        skipsUsedThisTurn: 0,
        ...nextCard(state),
        phase: 'playing',
      };

    case 'RESET_GAME':
      return {
        ...initialState,
        settings: state.settings,
      };

    default:
      return state;
  }
}

// ── Context ────────────────────────────────────────────────────────────────

interface GameContextValue {
  state: GameState;
  dispatch: React.Dispatch<Action>;
  // Convenience helpers
  updateSettings: (s: Partial<GameSettings>) => void;
  startGame: () => void;
  correctGuess: () => void;
  skipCard: () => void;
  endTurn: () => void;
  nextTurn: () => void;
  resetGame: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

const SESSION_KEY = 'taboo_politico_state';

// ── Provider ───────────────────────────────────────────────────────────────

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  // Hydrate from sessionStorage on first mount
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(SESSION_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as GameState;
        dispatch({ type: 'LOAD_STATE', payload: parsed });
      }
    } catch {
      // ignore
    }
  }, []);

  // Persist to sessionStorage on every state change
  useEffect(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  const updateSettings = useCallback(
    (s: Partial<GameSettings>) => dispatch({ type: 'UPDATE_SETTINGS', payload: s }),
    []
  );
  const startGame = useCallback(() => dispatch({ type: 'START_GAME' }), []);
  const correctGuess = useCallback(() => dispatch({ type: 'CORRECT_GUESS' }), []);
  const skipCard = useCallback(() => dispatch({ type: 'SKIP_CARD' }), []);
  const endTurn = useCallback(() => dispatch({ type: 'END_TURN' }), []);
  const nextTurn = useCallback(() => dispatch({ type: 'NEXT_TURN' }), []);
  const resetGame = useCallback(() => dispatch({ type: 'RESET_GAME' }), []);

  return (
    <GameContext.Provider
      value={{ state, dispatch, updateSettings, startGame, correctGuess, skipCard, endTurn, nextTurn, resetGame }}
    >
      {children}
    </GameContext.Provider>
  );
}

// ── Hook ───────────────────────────────────────────────────────────────────

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used inside <GameProvider>');
  return ctx;
}
