import type { LobbyStatus } from '@/domain/types/types';
import { StatusChip } from '@/components/molecules/StatusChip';

interface Props {
  lobbyStatus?: LobbyStatus | undefined;
  playerNickname: string;
  onMusicToggle: () => void;
  musicMuted: boolean;
}

export function LobbyHeader({ lobbyStatus, playerNickname, onMusicToggle, musicMuted }: Props) {
  return (
    <header className="lobby-header">
      <div>
        <h1>Lobby</h1>
        <p className="sub">Pokémon Stadium Lite</p>
      </div>
      <div className="lobby-header-right">
        {lobbyStatus && <StatusChip status={lobbyStatus} />}
        <button className="icon-btn" onClick={onMusicToggle} title={musicMuted ? 'Activar música' : 'Silenciar'}>
          {musicMuted ? '🔇' : '🎵'}
        </button>
      </div>
    </header>
  );
}