import { useBattleStore } from '@/features/battle/store';
import { BattleField } from '@/components/organisms/BattleField';
import { BattleLog } from '@/components/organisms/BattleLog';
import { Button } from '@/components/atoms/Button';
import { useBattle } from '../hooks/useBattle';

export function BattlePage() {
  const error = useBattleStore((s) => s.error);

  const {
    lobby,
    myTurn,
    currentNick,
    winner,
    isFinished,
    banner,
    muted,
    log,
    endRef,
    toggleMusic,
    handleAttack,
    handlePlayAgain,
  } = useBattle();

  if (!lobby) {
    return (
      <div className="game-root">
        <div className="game-info" style={{ marginTop: '4rem' }}>Cargando batalla…</div>
      </div>
    );
  }

  const me = lobby.players.find((p) => p.id === useBattleStore.getState().playerId);
  const opponent = lobby.players.find((p) => p.id !== useBattleStore.getState().playerId);

  return (
    <div className="game-root">
      <div className="battle-scene">
        <div className="battle-hud">
          <div className="turn-badge">
            {isFinished ? 'Batalla finalizada' : myTurn ? '⚔ ¡Tu turno!' : `Turno: ${currentNick}`}
          </div>
          <Button className="icon-btn" onClick={toggleMusic}>
            {muted ? '🔇' : '🎵'}
          </Button>
        </div>

        {error && <div className="game-alert battle-alert">⚠ {error}</div>}
        {banner && <div className={`battle-banner battle-banner--${banner.kind}`}>{banner.message}</div>}

        <div className="arena-stage">
          <BattleField player={opponent} role="opponent" />
          <BattleField player={me} role="self" active={myTurn} />
        </div>

        <div className="battle-dialog">
          {!isFinished && (
            <Button
              className="primary attack-cta"
              disabled={!myTurn}
              onClick={handleAttack}
              variant="primary"
            >
              {myTurn ? '⚔ ATACAR' : 'Esperando al rival…'}
            </Button>
          )}
          {isFinished && winner && (
            <div className="victory-box">
              <h2>🏆 ¡{winner.nickname} gana!</h2>
              <Button className="primary" onClick={handlePlayAgain} variant="primary">
                Jugar otra vez
              </Button>
            </div>
          )}
        </div>

        <BattleLog log={log} ref={endRef} />
      </div>
    </div>
  );
}