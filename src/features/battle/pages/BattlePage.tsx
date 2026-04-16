import { useNavigate } from 'react-router-dom';
import { useBattleStore } from '@/features/battle/store';
import { BattleField } from '@/components/organisms/BattleField';
import { useBattleLog } from '@/features/battle/hooks/useBattleLog';
import { useBattleBanner } from '@/features/battle/hooks/useBattleBanner';
import { useMusic } from '@/features/shared/useMusic';

export function BattlePage() {
  const navigate = useNavigate();
  const { lobby, playerId, attack, error, resetLobby } = useBattleStore();
  const { log, endRef } = useBattleLog();
  const { banner } = useBattleBanner();
  const { muted, toggle: toggleMusic } = useMusic('/assets/audio/battle.mp3', 0.35);

  if (!lobby) {
    return (
      <div className="game-root">
        <div className="game-info" style={{ marginTop: '4rem' }}>Cargando batalla…</div>
      </div>
    );
  }

  const me = lobby.players.find((p) => p.id === playerId);
  const opponent = lobby.players.find((p) => p.id !== playerId);
  const myTurn = lobby.currentTurnPlayerId === playerId;
  const currentNick =
    lobby.players.find((p) => p.id === lobby.currentTurnPlayerId)?.nickname ?? '—';
  const winner = lobby.winnerPlayerId
    ? lobby.players.find((p) => p.id === lobby.winnerPlayerId)
    : null;
  const isFinished = lobby.status === 'finished';

  return (
    <div className="game-root">
      <div className="battle-scene">
        <div className="battle-hud">
          <div className="turn-badge">
            {isFinished ? 'Batalla finalizada' : myTurn ? '⚔ ¡Tu turno!' : `Turno: ${currentNick}`}
          </div>
          <button className="icon-btn" onClick={toggleMusic}>{muted ? '🔇' : '🎵'}</button>
        </div>

        {error && <div className="game-alert battle-alert">⚠ {error}</div>}
        {banner && <div className={`battle-banner battle-banner--${banner.kind}`}>{banner.message}</div>}

        <div className="arena-stage">
          <BattleField player={opponent} role="opponent" />
          <BattleField player={me} role="self" active={myTurn} />
        </div>

        <div className="battle-dialog">
          {!isFinished && (
            <button
              className="primary attack-cta"
              disabled={!myTurn}
              onClick={() => attack()}
            >
              {myTurn ? '⚔ ATACAR' : 'Esperando al rival…'}
            </button>
          )}
          {isFinished && winner && (
            <div className="victory-box">
              <h2>🏆 ¡{winner.nickname} gana!</h2>
              <button
                className="primary"
                onClick={async () => {
                  await resetLobby();
                  navigate('/');
                }}
              >
                Jugar otra vez
              </button>
            </div>
          )}
        </div>

        <section className="battle-log-box">
          <h3>Registro</h3>
          <div className="log-scroll-game">
            {log.length === 0 && <p className="empty-txt">Esperando acción…</p>}
            {log.map((entry) => (
              <div key={entry.id} className={`log-line log-line--${entry.kind}`}>
                {entry.message}
              </div>
            ))}
            <div ref={endRef} />
          </div>
        </section>
      </div>
    </div>
  );
}
