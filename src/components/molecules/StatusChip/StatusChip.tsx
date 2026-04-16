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

export function StatusChip({ status }: Props) {
  return (
    <span className={`status-chip status-chip--${status}`}>
      {LABELS[status]}
    </span>
  );
}