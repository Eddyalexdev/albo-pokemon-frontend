import clsx from 'clsx';
import { useBattleStore } from '@/features/battle/store';
import { BattleField } from '@/components/organisms/BattleField';
import { BattleLog } from '@/components/organisms/BattleLog';
import { Button } from '@/components/atoms/Button';
import { useBattle } from '../hooks/useBattle';
import styles from './BattlePage.module.css';

const bannerVariantStyles: Record<string, string | undefined> = {
  battle_start: styles['banner--battle-start'],
  defeated: styles['banner--defeated'],
  entered: styles['banner--entered'],
  battle_end: styles['banner--battle-end'],
};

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
      <div className={styles.battleScene}>
        <div className={styles.battleHud}>
          <div className={styles.turnBadge}>
            {isFinished ? 'Batalla finalizada' : myTurn ? '¡Tu turno!' : `Turno: ${currentNick}`}
          </div>
          <Button className="icon-btn" onClick={toggleMusic}>
            {muted ? 'Música off' : 'Música on'}
          </Button>
        </div>

        {error && <div className={clsx('game-alert', styles.battleAlert)}>{error}</div>}
        {banner && (
          <div className={clsx(styles.battleBanner, bannerVariantStyles[banner.kind])}>
            {banner.message}
          </div>
        )}

        <div className={styles.arenaStage}>
          <BattleField player={opponent} role="opponent" />
          <BattleField player={me} role="self" active={myTurn} />
        </div>

        <div className={styles.battleDialog}>
          {!isFinished && (
            <Button
              className={styles.attackCta}
              variant="primary"
              disabled={!myTurn}
              onClick={handleAttack}
            >
              Atacar
            </Button>
          )}
          {isFinished && winner && (
            <div className={styles.victoryBox}>
              <h2>¡{winner.nickname} gana!</h2>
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
