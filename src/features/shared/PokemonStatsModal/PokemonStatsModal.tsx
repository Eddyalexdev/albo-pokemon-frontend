import type { Pokemon } from '@/domain/types/types';
import { Button } from '@/components/atoms/Button';

interface Props {
  pokemon: Pokemon;
  onClose: () => void;
}

export function PokemonStatsModal({ pokemon, onClose }: Props) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{pokemon.name} #{String(pokemon.id).padStart(3, '0')}</h2>
          <Button onClick={onClose}>Cerrar</Button>
        </div>
        <div className="modal-body">
          <div className="dex-detail">
            <img
              src={pokemon.sprite}
              alt={pokemon.name}
              className="big-sprite"
            />
            <div className="dx-name">{pokemon.name}</div>
            <div className="dx-num">#{String(pokemon.id).padStart(3, '0')}</div>
            {pokemon.type.length > 0 && (
              <div className="types">
                {pokemon.type.map((t) => (
                  <span key={t} className="type-chip">{t}</span>
                ))}
              </div>
            )}
            <div className="stats">
              {[
                { label: 'HP', value: pokemon.hp, max: pokemon.maxHp },
                { label: 'ATK', value: pokemon.attack },
                { label: 'DEF', value: pokemon.defense },
                { label: 'SPD', value: pokemon.speed },
              ].map(({ label, value, max }) => (
                <div key={label} className="stat-row">
                  <span className="stat-name">{label}</span>
                  <div className="stat-bar">
                    <div
                      className="stat-fill"
                      style={{ width: max ? `${(value / max) * 100}%` : `${Math.min(100, value)}%` }}
                    />
                  </div>
                  <span className="stat-val">{value}{max ? `/${max}` : ''}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}