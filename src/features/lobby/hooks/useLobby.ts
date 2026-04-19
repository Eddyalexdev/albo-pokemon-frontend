import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBattleStore } from '@/features/battle/store';
import { configStorage } from '@/infrastructure/storage/configStorage';
import { useMusic } from '@/features/shared/useMusic';

const TEAM_SIZE = 3;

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

  const { muted, toggle: toggleMusic } = useMusic('/assets/audio/bg-music.mp3', 0.03);

  const nickname = configStorage.getNickname() ?? '';
  const [isAssigning, setIsAssigning] = useState(false);
  const [assignError, setAssignError] = useState('');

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
  const canAssign = !!me && me.team.length === 0 && !isAssigning;
  const canReady = !!me && me.team.length === TEAM_SIZE && !me.ready;

  useEffect(() => {
    if ((me?.team.length ?? 0) > 0) setIsAssigning(false);
  }, [me?.team.length]);

  useEffect(() => {
    if (playerId && me && me.team.length === 0 && !isAssigning && !assignError) {
      setIsAssigning(true);
      assignPokemon()
        .catch((err) => {
          setIsAssigning(false);
          setAssignError(err instanceof Error ? err.message : 'Error al asignar equipo');
        })
        .finally(() => setIsAssigning(false));
    }
  }, [playerId, me?.team.length, isAssigning, assignPokemon, me, assignError]);

  const handleAssign = useCallback(async () => {
    setIsAssigning(true);
    try {
      await assignPokemon();
    } catch {
      setIsAssigning(false);
    }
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
    isAssigning,
    assignError,
    muted,
    // actions
    toggleMusic,
    handleAssign,
    handleReady,
  };
}
