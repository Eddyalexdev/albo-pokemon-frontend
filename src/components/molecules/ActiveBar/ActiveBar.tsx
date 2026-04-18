import clsx from 'clsx';
import type { Pokemon } from '@/domain/types/types';
import styles from './ActiveBar.module.css';

interface Props {
  pokemon: Pokemon;
  active?: boolean;
}

export function ActiveBar({ pokemon, active = false }: Props) {
  const pct = Math.max(0, (pokemon.hp / pokemon.maxHp) * 100);
  const fillColor = pct > 50 ? styles.hpHigh : pct > 25 ? styles.hpMid : styles.hpLow;

  return (
    <div className={clsx(styles.hpCard, active && styles.hpCardActive)}>
      <div className={styles.hpName}>{pokemon.name}</div>
      <div className={styles.hpBar}>
        <div className={clsx(styles.hpFill, fillColor)} style={{ width: `${pct}%` }} />
      </div>
      <div className={styles.hpNumbers}>
        {pokemon.hp} / {pokemon.maxHp}
      </div>
    </div>
  );
}
