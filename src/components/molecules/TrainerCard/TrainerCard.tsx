import type { Player, Pokemon } from '@/domain/types/types';

interface Props {
  player: Player | undefined;
  label: string;
  accent: 'me' | 'opponent';
  empty: string;
  loading?: boolean;
}

const STAT_MAX = { hp: 200, attack: 180, defense: 180, speed: 180 } as const;

export function TrainerCard({ player, label, accent, empty, loading = false }: Props) {
  if (!player) {
    return (
      <div className={`trainer-card trainer-card--${accent} is-empty`}>
        <header><h3>{label}</h3></header>
        <div className="trainer-card_container">
          <p className="empty-txt">{empty}</p>
        </div>
      </div>
    );
  }

  const showSkeletons = loading && player.team.length === 0;

  return (
    <div className={`trainer-card trainer-card--${accent}`}>
      <header>
        <h3>{label}: <span className="nick">{player.nickname}</span></h3>
        <span className={`ready-chip ready-chip--${player.ready ? 'on' : 'off'}`}>
          {player.ready ? 'Listo' : 'Eligiendo'}
        </span>
      </header>

      {showSkeletons ? (
        <div className="team-grid">
          {[0, 1, 2].map((i) => <PokemonTileSkeleton key={i} />)}
        </div>
      ) : player.team.length === 0 ? (
        <div className="trainer-card_container">
          <p className="empty-txt">Sin equipo todavía</p>
        </div>
      ) : (
        <div className="team-grid">
          {player.team.map((p) => (
            <PokemonTile key={p.id} pokemon={p} />
          ))}
        </div>
      )}
    </div>
  );
}

function PokemonTile({ pokemon }: { pokemon: Pokemon }) {
  const dexId = String(pokemon.id).padStart(3, '0');
  return (
    <article className={`mon-tile${pokemon.defeated ? ' is-defeated' : ''}`}>
      <div className="mon-tile_head">
        <span className="mon-dex">#{dexId}</span>
        <span className="mon-name">{pokemon.name}</span>
      </div>

      <div className="mon-tile_sprite">
        <img src={pokemon.sprite} alt={pokemon.name} />
      </div>

      {pokemon.type.length > 0 && (
        <div className="mon-types">
          {pokemon.type.map((t) => (
            <span key={t} className={`type-pill type-${t.toLowerCase()}`}>{t}</span>
          ))}
        </div>
      )}

      <div className="mon-stats-grid">
        <Stat label="HP"  value={pokemon.maxHp}   max={STAT_MAX.hp} />
        <Stat label="ATK" value={pokemon.attack}  max={STAT_MAX.attack} />
        <Stat label="DEF" value={pokemon.defense} max={STAT_MAX.defense} />
        <Stat label="SPD" value={pokemon.speed}   max={STAT_MAX.speed} />
      </div>

      {pokemon.moves.length > 0 && (
        <div className="mon-moves">
          <div className="mon-moves_title">Movimientos</div>
          <ul>
            {pokemon.moves.slice(0, 4).map((m) => (
              <li key={m.name} className={`move-row type-bg-${m.type.toLowerCase()}`}>
                <span className="move-name">{m.name}</span>
                <span className="move-meta">{m.power} pwr · {m.accuracy}%</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}

function Stat({ label, value, max }: { label: string; value: number; max: number }) {
  const pct = Math.max(4, Math.min(100, Math.round((value / max) * 100)));
  return (
    <div className="stat-row">
      <span className="stat-name">{label}</span>
      <div className="stat-bar"><div className="stat-fill" style={{ width: `${pct}%` }} /></div>
      <span className="stat-val">{value}</span>
    </div>
  );
}

function PokemonTileSkeleton() {
  return (
    <article className="mon-tile mon-tile--skeleton" aria-busy="true">
      <div className="mon-tile_head">
        <span className="sk-bar sk-bar--xs" />
        <span className="sk-bar sk-bar--sm" />
      </div>
      <div className="mon-tile_sprite"><span className="sk-circle" /></div>
      <div className="mon-types">
        <span className="sk-pill" />
        <span className="sk-pill" />
      </div>
      <div className="mon-stats-grid">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="stat-row">
            <span className="sk-bar sk-bar--xxs" />
            <span className="sk-bar sk-bar--bar" />
            <span className="sk-bar sk-bar--xs" />
          </div>
        ))}
      </div>
      <div className="mon-moves">
        <span className="sk-bar sk-bar--sm" />
        <span className="sk-bar sk-bar--row" />
        <span className="sk-bar sk-bar--row" />
      </div>
    </article>
  );
}
