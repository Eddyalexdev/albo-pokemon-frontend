import { useEffect, useRef } from 'react';
import type { Pokemon } from '@/domain/types/types';
import { Button } from '@/components/atoms/Button';
import styles from './PokemonStatsModal.module.css';

interface Props {
  pokemon: Pokemon;
  onClose: () => void;
}

export function PokemonStatsModal({ pokemon, onClose }: Props) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    modalRef.current?.focus();
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className={styles.modalBackdrop} onClick={onClose} role="presentation">
      <div
        ref={modalRef}
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pokemon-modal-title"
        tabIndex={-1}
      >
        <div className={styles.modalHeader}>
          <h2 id="pokemon-modal-title">{pokemon.name} #{String(pokemon.id).padStart(3, '0')}</h2>
          <Button onClick={onClose}>Cerrar</Button>
        </div>
        <div className={styles.modalBody}>
          <div className={styles.dexDetail}>
            <img
              src={pokemon.sprite}
              alt={pokemon.name}
              className={styles.bigSprite}
            />
            <div className={styles.dxName}>{pokemon.name}</div>
            <div className={styles.dxNum}>#{String(pokemon.id).padStart(3, '0')}</div>
            {pokemon.type.length > 0 && (
              <div className={styles.types}>
                {pokemon.type.map((t) => (
                  <span key={t} className={styles.typeChip}>{t}</span>
                ))}
              </div>
            )}
            <div className={styles.stats}>
              {[
                { label: 'HP', value: pokemon.hp, max: pokemon.maxHp },
                { label: 'ATK', value: pokemon.attack },
                { label: 'DEF', value: pokemon.defense },
                { label: 'SPD', value: pokemon.speed },
              ].map(({ label, value, max }) => (
                <div key={label} className={styles.statRow}>
                  <span className={styles.statName}>{label}</span>
                  <div className={styles.statBar}>
                    <div
                      className={styles.statFill}
                      style={{ width: max ? `${(value / max) * 100}%` : `${Math.min(100, value)}%` }}
                    />
                  </div>
                  <span className={styles.statVal}>{value}{max ? `/${max}` : ''}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
