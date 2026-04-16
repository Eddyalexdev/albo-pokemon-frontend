import type { Pokemon } from '@/domain/types/types';

interface Props {
  pokemon: Pokemon;
}

export function ActiveBar({ pokemon }: Props) {
  const pct = Math.max(0, (pokemon.hp / pokemon.maxHp) * 100);
  const hpColor = pct > 50 ? 'hp-high' : pct > 25 ? 'hp-mid' : 'hp-low';

  return (
    <div className="hp-card">
      <div className="hp-name">{pokemon.name}</div>
      <div className="hp-bar-game">
        <div className={`hp-fill-game ${hpColor}`} style={{ width: `${pct}%` }} />
      </div>
      <div className="hp-numbers">{pokemon.hp} / {pokemon.maxHp}</div>
    </div>
  );
}
