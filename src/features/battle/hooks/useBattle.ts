import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBattleStore } from '@/features/battle/store';
import { useBattleLog } from './useBattleLog';
import { useBattleBanner } from './useBattleBanner';
import { useMusic } from '@/features/shared/useMusic';

export function useBattle() {
  const navigate = useNavigate();
  const {
    lobby,
    playerId,
    attack,
    resetLobby,
    error,
  } = useBattleStore();

  const { log, endRef } = useBattleLog();
  const { banner } = useBattleBanner();
  const { muted, toggle: toggleMusic } = useMusic('/assets/audio/battle-music.mp3', 0.01);

  const me = lobby?.players.find((p) => p.id === playerId);
  const opponent = lobby?.players.find((p) => p.id !== playerId);
  const activePokemon = me?.team[me?.activeIndex ?? 0];
  const moves = activePokemon?.moves ?? [];
  const myTurn = lobby?.currentTurnPlayerId === playerId;
  const currentNick =
    lobby?.players.find((p) => p.id === lobby?.currentTurnPlayerId)?.nickname ?? '—';
  const winner = lobby?.winnerPlayerId
    ? lobby.players.find((p) => p.id === lobby.winnerPlayerId)
    : null;
  const isFinished = lobby?.status === 'finished';

  const handleAttack = useCallback((moveName?: string) => {
    attack(moveName);
  }, [attack]);

  const handlePlayAgain = useCallback(async () => {
    await resetLobby();
    navigate('/');
  }, [resetLobby, navigate]);

  return {
    // state
    lobby,
    playerId,
    error,
    me,
    opponent,
    myTurn,
    currentNick,
    winner,
    isFinished,
    log,
    banner,
    muted,
    moves,
    // refs
    endRef,
    // actions
    toggleMusic,
    handleAttack,
    handlePlayAgain,
  };
}
