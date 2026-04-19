import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBattleStore } from '@/features/battle/store';
import { configStorage } from '@/infrastructure/storage/configStorage';
import { useMusic } from '@/features/shared/useMusic';
import { GAME } from '@/domain/constants';

/**
 * useLobby — Lobby hook
 *
 * FLUJO DE ENTRADA AL LOBBY:
 * 1. useEffect [init] → checkea que baseUrl y nickname existan
 *    - Si no hay baseUrl → navigate('/config')
 *    - Si no hay nickname → navigate('/')
 *    - Si está todo ok → connect(baseUrl)
 *
 * 2. useEffect [join] → cuando connected, llama joinLobby(nickname)
 *
 * 3. useEffect [autoAssign] → cuando playerId existe y team.length === 0
 *    → llama assignPokemon() automáticamente
 *
 * 4. useEffect [navigate] → cuando lobby.status === 'battling'
 *    → navigate('/battle')
 *
 * Cada efecto depende del anterior (connect → joinLobby → assignPokemon).
 */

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

  // Derived values (computed early so effects can reference them)
  const me = lobby?.players.find((p) => p.id === playerId);
  const opponent = lobby?.players.find((p) => p.id !== playerId);

  // 1. Init: connect to server
  useEffect(() => {
    const baseUrl = configStorage.getBaseUrl();
    if (!baseUrl) { navigate('/config'); return; }
    if (!nickname) { navigate('/'); return; }
    if (!connected) void connect(baseUrl);
  }, [connect, connected, navigate, nickname]);

  // 2. Join: enter the lobby once connected
  useEffect(() => {
    if (connected && !playerId && nickname) {
      void joinLobby(nickname);
    }
  }, [connected, playerId, nickname, joinLobby]);

  // 3. Auto-assign: get a team automatically when joining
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

  // 4. Navigate: go to battle once it starts
  useEffect(() => {
    if (lobby?.status === 'battling') navigate('/battle');
  }, [lobby?.status, navigate]);

  const canAssign = !!me && me.team.length === 0 && !isAssigning;
  const canReady = !!me && me.team.length === GAME.TEAM_SIZE && !me.ready;

  useEffect(() => {
    if ((me?.team.length ?? 0) > 0) setIsAssigning(false);
  }, [me?.team.length]);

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