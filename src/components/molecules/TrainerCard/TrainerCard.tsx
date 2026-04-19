import clsx from 'clsx';
import type { Player, Pokemon } from '@/domain/types/types';
import styles from './TrainerCard.module.css';

interface Props {
  player: Player | undefined;
  label: string;
  accent: 'me' | 'opponent';
  empty: string;
  loading?: boolean;
  onPokemonClick?: (pokemon: Pokemon) => void;
}

// Pokémon stats range 0-255 in official games
// We use 200 for HP (slightly above average) and 180 for other stats as display maximums
const STAT_MAX = { hp: 200, attack: 180, defense: 180, speed: 180 } as const;

const ACCENT_CLASSES: Record<Props['accent'], string> = {
  me: styles.trainerCardMe!,
  opponent: styles.trainerCardOpponent!,
};

const TYPE_CLASSES: Record<string, string | undefined> = {
  normal: styles.typeNormal,
  fire: styles.typeFire,
  water: styles.typeWater,
  electric: styles.typeElectric,
  grass: styles.typeGrass,
  ice: styles.typeIce,
  fighting: styles.typeFighting,
  poison: styles.typePoison,
  ground: styles.typeGround,
  flying: styles.typeFlying,
  psychic: styles.typePsychic,
  bug: styles.typeBug,
  rock: styles.typeRock,
  ghost: styles.typeGhost,
  dragon: styles.typeDragon,
  dark: styles.typeDark,
  steel: styles.typeSteel,
  fairy: styles.typeFairy,
};

export function TrainerCard({ player, label, accent, empty, loading = false, onPokemonClick }: Props) {
  const accentClass = ACCENT_CLASSES[accent];

  if (!player) {
    return (
      <div className={clsx(styles.trainerCard, accentClass, styles.isEmpty)}>
        <header><h3>{label}</h3></header>
        <div className={styles.trainerCardContainer}>
          <p className={styles.emptyText}>{empty}</p>
        </div>
      </div>
    );
}

  const showSkeletons = loading && player.team.length === 0;

  return (
    <div className={clsx(styles.trainerCard, accentClass)}>
      <header>
        <h3>{label}: <span className={styles.nick}>{player.nickname}</span></h3>
        <span className={clsx(styles.readyChip, player.ready ? styles.readyChipOn : styles.readyChipOff)}>
          {player.ready ? 'Listo' : 'Eligiendo'}
        </span>
      </header>

      {showSkeletons ? (
        <div className={styles.teamGrid}>
          {[0, 1, 2].map((i) => <PokemonTileSkeleton key={i} />)}
        </div>
      ) : player.team.length === 0 ? (
        <div className={styles.trainerCardContainer}>
          <p className={styles.emptyText}>Sin equipo todavía</p>
        </div>
      ) : (
        <div className={styles.teamGrid}>
          {player.team.map((p) => (
            <PokemonTile key={p.id} pokemon={p} {...(onPokemonClick && { onPokemonClick })} />
          ))}
        </div>
      )}
    </div>
  );
}

function PokemonTile({ pokemon, onPokemonClick }: { pokemon: Pokemon; onPokemonClick?: (pokemon: Pokemon) => void }) {
  const dexId = String(pokemon.id).padStart(3, '0');
  return (
    <button
      type="button"
      className={clsx(styles.monTile, pokemon.defeated && styles.monTileDefeated)}
      onClick={() => onPokemonClick?.(pokemon)}
      aria-label={`Ver detalles de ${pokemon.name}`}
    >
      <div className={styles.monTileHead}>
        <span className={styles.monDex}>#{dexId}</span>
        <span className={styles.monName}>{pokemon.name}</span>
      </div>

      <div className={styles.monTileSprite}>
        <img src={pokemon.sprite} alt={pokemon.name} />
      </div>

      {pokemon.type.length > 0 && (
        <div className={styles.monTypes}>
          {pokemon.type.map((t) => (
            <span
              key={t}
              className={clsx(styles.typePill, TYPE_CLASSES[t.toLowerCase()])}
            >
              {t}
            </span>
          ))}
        </div>
      )}

      <div className={styles.monStatsGrid}>
        <Stat label="HP"  value={pokemon.maxHp}   max={STAT_MAX.hp} />
        <Stat label="ATK" value={pokemon.attack}  max={STAT_MAX.attack} />
        <Stat label="DEF" value={pokemon.defense} max={STAT_MAX.defense} />
        <Stat label="SPD" value={pokemon.speed}   max={STAT_MAX.speed} />
      </div>
    </button>
  );
}

function Stat({ label, value, max }: { label: string; value: number; max: number }) {
  const pct = Math.max(4, Math.min(100, Math.round((value / max) * 100)));
  return (
    <div className={styles.statRow}>
      <span className={styles.statName}>{label}</span>
      <div className={styles.statBar}>
        <div className={styles.statFill} style={{ width: `${pct}%` }} />
      </div>
      <span className={styles.statVal}>{value}</span>
    </div>
  );
}

function PokemonTileSkeleton() {
  return (
    <article className={clsx(styles.monTile, styles.monTileSkeleton)} aria-busy="true">
      <div className={styles.monTileHead}>
        <span className={clsx(styles.skBar, styles.skBarXs)} />
        <span className={clsx(styles.skBar, styles.skBarSm)} />
      </div>
      <div className={styles.monTileSprite}><span className={styles.skCircle} /></div>
      <div className={styles.monTypes}>
        <span className={styles.skPill} />
        <span className={styles.skPill} />
      </div>
      <div className={styles.monStatsGrid}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={styles.statRow}>
            <span className={clsx(styles.skBar, styles.skBarXxs)} />
            <span className={clsx(styles.skBar, styles.skBarBar)} />
            <span className={clsx(styles.skBar, styles.skBarXs)} />
          </div>
        ))}
      </div>
    </article>
  );
}
