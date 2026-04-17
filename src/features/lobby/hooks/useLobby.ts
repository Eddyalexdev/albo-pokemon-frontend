import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBattleStore } from '@/features/battle/store';
import { configStorage } from '@/infrastructure/storage/configStorage';
import type { Pokemon } from '@/domain/types/types';
import { useMusic } from '@/features/shared/useMusic';

export function useLobby() {
  const navigate = useNavigate();
  const {
    connect,
    connected,
    joinLobby,
    assignPokemon,
    ready,
    lobby,
    playerId,
    error,
  } = useBattleStore();

  const [selected, setSelected] = useState<Pokemon | null>(null);
  const { muted, toggle: toggleMusic } = useMusic('/assets/audio/bg-music.mp3', 0.03);

  const nickname = configStorage.getNickname() ?? '';

  useEffect(() => {
    const baseUrl = configStorage.getBaseUrl();
    if (!baseUrl) { navigate('/config'); return; }
    if (!nickname) { navigate('/'); return; }
    if (!connected) void connect(baseUrl);
  }, [connect, connected, navigate, nickname]);

  useEffect(() => {
    if (connected && !playerId && nickname) {
      void joinLobby(nickname);
    }
  }, [connected, playerId, nickname, joinLobby]);

  useEffect(() => {
    if (lobby?.status === 'battling') navigate('/battle');
  }, [lobby?.status, navigate]);

  const me = lobby?.players.find((p) => p.id === playerId);
  const opponent = lobby?.players.find((p) => p.id !== playerId);
  const canAssign = !!me && me.team.length === 0;
  const canReady = !!me && me.team.length === 3 && !me.ready;

  const handleAssign = useCallback(() => {
    assignPokemon();
  }, [assignPokemon]);

  const handleReady = useCallback(() => {
    ready();
  }, [ready]);

  return {
    // state
    connected,
    lobby,
    playerId,
    error,
    nickname,
    me,
    opponent,
    canAssign,
    canReady,
    selected,
    muted,
    // actions
    setSelected,
    toggleMusic,
    handleAssign,
    handleReady,
  };
}
