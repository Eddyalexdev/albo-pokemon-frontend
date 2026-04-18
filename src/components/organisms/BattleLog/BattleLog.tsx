import clsx from 'clsx';
import { forwardRef } from 'react';
import type { LogEntry } from '@/features/battle/store';
import styles from './BattleLog.module.css';

const logLineVariants: Record<LogEntry['kind'], string | undefined> = {
  turn: styles.logLineTurn,
  defeated: styles.logLineDefeated,
  entered: styles.logLineEntered,
  battle_start: styles.logLineBattleStart,
  battle_end: styles.logLineBattleEnd,
  info: undefined,
};

interface Props {
  log: LogEntry[];
}

export const BattleLog = forwardRef<HTMLDivElement, Props>(({ log }, ref) => {
  return (
    <section className={styles.logBox}>
      <h3>Registro</h3>
      <div className={styles.scrollArea}>
        {log.length === 0 && <p className={styles.emptyText}>Esperando acción…</p>}
        {log.map((entry) => (
          <div key={entry.id} className={clsx(styles.logLine, logLineVariants[entry.kind])}>
            {entry.message}
          </div>
        ))}
        <div ref={ref} />
      </div>
    </section>
  );
});

BattleLog.displayName = 'BattleLog';
