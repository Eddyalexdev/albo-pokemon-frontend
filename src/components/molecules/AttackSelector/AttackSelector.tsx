import type { Move } from '@/domain/types/types';
import { Button } from '@/components/atoms/Button';
import styles from './AttackSelector.module.css';

interface Props {
  moves: Move[];
  disabled: boolean;
  onSelect: (moveName: string) => void;
}

const TYPE_COLORS: Record<string, string> = {
  electric: '#f7c545',
  fire: '#e05252',
  water: '#4a90d9',
  grass: '#5cb85c',
  normal: '#a8a878',
  fighting: '#c0392b',
  flying: '#a890e8',
  poison: '#a040d0',
  ground: '#d4a84b',
  rock: '#b8a038',
  bug: '#a8b820',
  ghost: '#705898',
  steel: '#b8b8d0',
  dragon: '#7038f8',
  dark: '#705848',
  fairy: '#e898d8',
};

export function AttackSelector({ moves, disabled, onSelect }: Props) {
  if (moves.length === 0) {
    return (
      <div className={styles.noMoves}>
        <Button disabled variant="primary" className="attack-cta">
          Sin movimientos disponibles
        </Button>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h4 className={styles.title}>Elegí tu movimiento</h4>
      <div className={styles.grid}>
        {moves.map((move) => {
          const color = TYPE_COLORS[move.type.toLowerCase()] ?? TYPE_COLORS.normal;
          return (
            <Button
              key={move.name}
              className={styles.moveBtn}
              disabled={disabled}
              onClick={() => onSelect(move.name)}
              style={{ '--type-color': color } as React.CSSProperties}
            >
              <span className={styles.moveName}>{move.name}</span>
              <span className={styles.movePower}>{move.power}pwr</span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}