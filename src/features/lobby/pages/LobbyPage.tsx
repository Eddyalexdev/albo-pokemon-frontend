import { useBattleStore } from '@/features/battle/store';
import { TrainerCard } from '@/components/molecules/TrainerCard';
import { LobbyHeader } from '@/components/organisms/LobbyHeader';
import { Button } from '@/components/atoms/Button';
import { useLobby } from '../hooks/useLobby';
import styles from './LobbyPage.module.css';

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
    isAssigning,
    muted,
    toggleMusic,
    handleAssign,
    handleReady,
  } = useLobby();

  return (
    <div className="game-root game-scroll">
      <div className={styles.lobbyWrap}>
        <LobbyHeader
          lobbyStatus={lobby?.status}
          playerNickname={nickname}
          onMusicToggle={toggleMusic}
          musicMuted={muted}
        />

        {error && <div className="game-alert">{error}</div>}

        {!connected && (
          <div className="game-info">Conectando al servidor…</div>
        )}

        {connected && (
          <div className={styles.lobbyContainer}>
            <div className={styles.lobbyStats}>
              <div><span>Estado</span><strong>{states[lobby?.status ?? "other"]}</strong></div>
              <div><span>Jugadores</span><strong>{lobby?.players.length ?? 0} / 2</strong></div>
              <div><span>Tu Nombre: </span><strong>{nickname}</strong></div>
            </div>

            <div className={styles.lobbyPlayers}>
              <TrainerCard
                player={me}
                label="Tú"
                accent="me"
                empty="Uniéndote al lobby..."
                loading={isAssigning}
              />
              <TrainerCard
                player={opponent}
                label="Rival"
                accent="opponent"
                empty="Esperando un segundo entrenador…"
              />
            </div>

            <div className={styles.lobbyActions}>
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
              <p className={styles.hintLine}>Revisá las stats y los movimientos antes de marcarte listo</p>
            )}
            {me?.ready && !opponent?.ready && (
              <p className={styles.hintLine}>Esperando al rival…</p>
            )}
            {me?.ready && opponent?.ready && (
              <p className={styles.hintLine}>¡Comenzando la batalla!</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
