import type { Player, Pokemon } from '@/domain/types/types';
import { Button } from '@/components/atoms/Button';

interface Props {
  player: Player | undefined;
  label: string;
  accent: 'me' | 'opponent';
  onSelect: (p: Pokemon) => void;
  empty: string;
}

export function TrainerCard({ player, label, accent, onSelect, empty }: Props) {
  if (!player) {
    return (
      <div className={`trainer-card trainer-card--${accent} is-empty`}>
        <header><h3>{label}</h3></header>
        <p className="empty-txt">{empty}</p>
      </div>
    );
  }

  return (
    <div className={`trainer-card trainer-card--${accent}`}>
      <header>
        <h3>{label}: <span className="nick">{player.nickname}</span></h3>
        <span className={`ready-chip ready-chip--${player.ready ? 'on' : 'off'}`}>
          {player.ready ? '✓ Listo' : '… Eligiendo'}
        </span>
      </header>
      {player.team.length === 0 ? (
        <>
          <p className="empty-txt">Sin equipo todavía</p>
          <div className="skeleton-cards">
            {
              [1,2,3].map(s => 
                <div className="skeleton-card_container">
                  <div className="skeleton-card_header"></div>
                  <div className="skeleton-card_name"></div>
                </div>
              )
            }
          </div>
        </>
      ) : (
        <div className="team-row">
          {player.team.map((p) => (
            <Button
              key={p.id}
              className="team-mon"
              onClick={() => onSelect(p)}
              title={`Ver ficha de ${p.name}`}
            >
              <img src={p.sprite} alt={p.name} />
              <span className="mon-name">{p.name}</span>
              <span className="mon-stats">HP {p.maxHp} · ATK {p.attack}</span>
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
