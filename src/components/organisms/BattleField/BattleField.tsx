import clsx from 'clsx';
import type { Player } from '@/domain/types/types';
import { memo } from 'react';
import { ActiveBar } from '@/components/molecules/ActiveBar';
import { PokeballIndicator } from '@/components/molecules/PokeballIndicator';
import styles from './BattleField.module.css';

interface Props {
  player: Player | undefined;
  role: 'opponent' | 'self';
  active?: boolean;
}

function BattleFieldInner({ player, role, active = false }: Props) {
  const roleClass = role === 'opponent' ? styles.fieldOpponent : styles.fieldSelf;

  if (!player) {
    return <div className={clsx(styles.field, roleClass, styles.isEmpty)}>—</div>;
  }

  const activeMon = player.team[player.activeIndex];
  const alive = player.team.filter((p) => !p.defeated).length;

  return (
    <div className={clsx(styles.field, roleClass, active && styles.fieldActive)}>
      <div className={styles.fieldInfo}>
        <div className={styles.trainerLine}>
          <strong>{player.nickname}</strong>
          <span className={styles.aliveCount}>
            {alive}/{player.team.length}
          </span>
        </div>
        {activeMon && <ActiveBar pokemon={activeMon} />}
        <PokeballIndicator team={player.team} activeIndex={player.activeIndex} />
      </div>
      {activeMon && (
        <div className={styles.platform}>
          <img
            src={activeMon.sprite}
            alt={activeMon.name}
            className={clsx(styles.monSprite, role === 'opponent' && styles.monSpriteOpponent)}
          />
          <div className={styles.platformShadow} />
        </div>
      )}
    </div>
  );
}

export const BattleField = memo(BattleFieldInner);
