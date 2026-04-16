import type { Player, Pokemon } from '@/domain/types/types';
import { memo } from 'react';

interface Props {
  player: Player | undefined;
  role: 'opponent' | 'self';
  active?: boolean;
}

function BattleFieldInner({ player, role, active = false }: Props) {
  if (!player) return <div className={`field field--${role} is-empty`}>—</div>;
  const activeMon = player.team[player.activeIndex];
  const alive = player.team.filter((p) => !p.defeated).length;

  return (
    <div className={`field field--${role} ${active ? 'field--active' : ''}`}>
      <div className="field-info">
        <div className="trainer-line">
          <strong>{player.nickname}</strong>
          <span className="alive-count">{alive}/{player.team.length}</span>
        </div>
        {activeMon && <ActiveBar pokemon={activeMon} />}
        <div className="pokeballs">
          {player.team.map((p, idx) => (
            <span
              key={p.id}
              className={`ball ${p.defeated ? 'ball--out' : ''} ${idx === player.activeIndex ? 'ball--in' : ''}`}
              title={`${p.name} · ${p.hp}/${p.maxHp} HP`}
            />
          ))}
        </div>
      </div>
      {activeMon && (
        <div className={`platform platform--${role}`}>
          <img
            src={activeMon.sprite}
            alt={activeMon.name}
            className={`mon-sprite mon-sprite--${role}`}
          />
          <div className="platform-shadow" />
        </div>
      )}
    </div>
  );
}

function ActiveBar({ pokemon }: { pokemon: Pokemon }) {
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

export const BattleField = memo(BattleFieldInner);