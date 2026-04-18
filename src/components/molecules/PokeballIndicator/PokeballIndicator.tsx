import clsx from 'clsx';
import type { Pokemon } from '@/domain/types/types';
import styles from './PokeballIndicator.module.css';

interface Props {
  team: Pokemon[];
  activeIndex: number;
}

export function PokeballIndicator({ team, activeIndex }: Props) {
  return (
    <div className={styles.pokeballs}>
      {team.map((pokemon, idx) => (
        <span
          key={pokemon.id}
          className={clsx(
            styles.ball,
            pokemon.defeated && styles.ballOut,
            idx === activeIndex && !pokemon.defeated && styles.ballIn,
          )}
          title={`${pokemon.name} · ${pokemon.hp}/${pokemon.maxHp} HP`}
        />
      ))}
    </div>
  );
}
