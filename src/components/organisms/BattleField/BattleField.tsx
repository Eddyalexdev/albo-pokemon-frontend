import type { Player } from '@/domain/types/types';
import { memo } from 'react';
import { ActiveBar } from '@/components/molecules/ActiveBar';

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

export const BattleField = memo(BattleFieldInner);
