import type { Pokemon } from '@/domain/types/types';
import styles from './PokeballIndicator.module.css';

interface Props {
  team: Pokemon[];
  activeIndex: number;
}

export function PokeballIndicator({ team, activeIndex }: Props) {
  return (
    <div className="pokeballs">
      {team.map((pokemon, idx) => (
        <span
          key={pokemon.id}
          className={`
            ball
            ${pokemon.defeated ? 'ball--out' : ''}
            ${idx === activeIndex && !pokemon.defeated ? 'ball--in' : ''}
          `}
          title={`${pokemon.name} · ${pokemon.hp}/${pokemon.maxHp} HP`}
        />
      ))}
    </div>
  );
}
