import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBattleStore } from '@/features/battle/store';
import { configStorage } from '@/infrastructure/storage/configStorage';
import type { Pokemon } from '@/domain/types/types';
import { TrainerCard } from '@/components/molecules/TrainerCard';
import { StatusChip } from '@/components/molecules/StatusChip';
import { PokemonStatsModal } from '@/features/shared/PokemonStatsModal';
import { useMusic } from '@/features/shared/useMusic';

export function LobbyPage() {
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
  const { muted, toggle: toggleMusic } = useMusic('/assets/audio/lobby.mp3', 0.3);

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

  return (
    <div className="game-root game-scroll">
      <div className="lobby-wrap">
        <header className="lobby-header">
          <div>
            <h1>Lobby</h1>
            <p className="sub">Pokémon Stadium Lite</p>
          </div>
          <div className="lobby-header-right">
            {lobby && <StatusChip status={lobby.status} />}
            <button className="icon-btn" onClick={toggleMusic} title={muted ? 'Activar música' : 'Silenciar'}>
              {muted ? '🔇' : '🎵'}
            </button>
          </div>
        </header>

        {error && <div className="game-alert">⚠ {error}</div>}

        {!connected && (
          <div className="game-info">Conectando al servidor…</div>
        )}

        {connected && (
          <>
            <div className="lobby-stats">
              <div><span>Estado</span><strong>{lobby?.status ?? '—'}</strong></div>
              <div><span>Jugadores</span><strong>{lobby?.players.length ?? 0} / 2</strong></div>
              <div><span>Vos</span><strong>{nickname}</strong></div>
            </div>

            <div className="lobby-players">
              <TrainerCard
                player={me}
                label="Tú"
                accent="me"
                onSelect={setSelected}
                empty="Uniéndote al lobby..."
              />
              <TrainerCard
                player={opponent}
                label="Rival"
                accent="opponent"
                onSelect={setSelected}
                empty="Esperando un segundo entrenador…"
              />
            </div>

            <div className="lobby-actions">
              <button
                disabled={!canAssign}
                onClick={() => assignPokemon()}
                className="gold"
              >
                🎲 Asignar equipo al azar
              </button>
              <button
                disabled={!canReady}
                className="primary"
                onClick={() => ready()}
              >
                ✓ Listo para combatir
              </button>
            </div>

            {me?.team && me.team.length > 0 && !me.ready && (
              <p className="hint-line">Tocá un Pokémon para ver sus estadísticas antes de pelear</p>
            )}
            {me?.ready && !opponent?.ready && (
              <p className="hint-line">Esperando al rival…</p>
            )}
            {me?.ready && opponent?.ready && (
              <p className="hint-line">¡Comenzando la batalla!</p>
            )}
          </>
        )}
      </div>

      {selected && <PokemonStatsModal pokemon={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
