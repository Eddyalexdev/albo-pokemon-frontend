import { useBattleStore } from '@/features/battle/store';
import { TrainerCard } from '@/components/molecules/TrainerCard';
import { PokemonStatsModal } from '@/features/shared/PokemonStatsModal';
import { LobbyHeader } from '@/components/organisms/LobbyHeader';
import { Button } from '@/components/atoms/Button';
import { useLobby } from '../hooks/useLobby';

export function LobbyPage() {
  const error = useBattleStore((s) => s.error);
  const states: Record<string, string> = {
    "waiting": "Esperando...",
    "ready": "Listo",
    "battling": "En batalla",
    "finished": "Finalizado",
    "other": "-",
  }

  const {
    connected,
    lobby,
    nickname,
    me,
    opponent,
    canAssign,
    canReady,
    selected,
    muted,
    setSelected,
    toggleMusic,
    handleAssign,
    handleReady,
  } = useLobby();

  return (
    <div className="game-root game-scroll">
      <div className="lobby-wrap">
        <LobbyHeader
          lobbyStatus={lobby?.status}
          playerNickname={nickname}
          onMusicToggle={toggleMusic}
          musicMuted={muted}
        />

        {error && <div className="game-alert">⚠ {error}</div>}

        {!connected && (
          <div className="game-info">Conectando al servidor…</div>
        )}

        {connected && (
          <div className="lobby-container">
            <div className="lobby-stats">
              <div><span>Estado</span><strong>{states[lobby?.status ?? "other"]}</strong></div>
              <div><span>Jugadores</span><strong>{lobby?.players.length ?? 0} / 2</strong></div>
              <div><span>Tu Nombre: </span><strong>{nickname}</strong></div>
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
              <Button
                disabled={!canAssign}
                onClick={handleAssign}
                variant="gold"
              >
                Asignar equipo al azar
              </Button>
              <Button
                disabled={!canReady}
                onClick={handleReady}
                variant="primary"
              >
                Listo para combatir
              </Button>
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
          </div>
        )}
      </div>

      {selected && <PokemonStatsModal pokemon={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
