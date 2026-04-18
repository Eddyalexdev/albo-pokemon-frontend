import type { LobbyStatus } from '@/domain/types/types';
import { StatusChip } from '@/components/molecules/StatusChip';
import { Button } from '@/components/atoms/Button';
import styles from './LobbyHeader.module.css';

interface Props {
  lobbyStatus?: LobbyStatus | undefined;
  playerNickname: string;
  onMusicToggle: () => void;
  musicMuted: boolean;
}

export function LobbyHeader({ lobbyStatus, onMusicToggle, musicMuted }: Props) {
  return (
    <header className={styles.lobbyHeader}>
      <div>
        <h1>Lobby</h1>
        <p className={styles.sub}>Pokémon Stadium Lite</p>
      </div>
      <div className={styles.lobbyHeaderRight}>
        {lobbyStatus && <StatusChip status={lobbyStatus} />}
        <Button className="icon-btn" onClick={onMusicToggle} title={musicMuted ? 'Activar música' : 'Silenciar'}>
          {musicMuted ? 'Música off' : 'Música on'}
        </Button>
      </div>
    </header>
  );
}
