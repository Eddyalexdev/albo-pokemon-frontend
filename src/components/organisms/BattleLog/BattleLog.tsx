import { forwardRef } from 'react';
import type { LogEntry } from '@/features/battle/store';
import styles from './BattleLog.module.css';

interface Props {
  log: LogEntry[];
}

export const BattleLog = forwardRef<HTMLDivElement, Props>(({ log }, ref) => {
  return (
    <section className={styles.logBox}>
      <h3>Registro</h3>
      <div className={styles.scrollArea}>
        {log.length === 0 && <p className="empty-txt">Esperando acción…</p>}
        {log.map((entry) => (
          <div key={entry.id} className={`log-line log-line--${entry.kind}`}>
            {entry.message}
          </div>
        ))}
        <div ref={ref} />
      </div>
    </section>
  );
});

BattleLog.displayName = 'BattleLog';