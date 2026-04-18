import clsx from 'clsx';
import type { LobbyStatus } from '@/domain/types/types';
import styles from './StatusChip.module.css';

interface Props {
  status: LobbyStatus;
}

const LABELS: Record<LobbyStatus, string> = {
  waiting: 'Esperando',
  ready: 'Listo',
  battling: 'Combate',
  finished: 'Finalizado',
};

const VARIANTS: Record<LobbyStatus, string> = {
  waiting: styles.waiting!,
  ready: styles.ready!,
  battling: styles.battling!,
  finished: styles.finished!,
};

export function StatusChip({ status }: Props) {
  return (
    <span className={clsx(styles.statusChip, VARIANTS[status])}>
      {LABELS[status]}
    </span>
  );
}
