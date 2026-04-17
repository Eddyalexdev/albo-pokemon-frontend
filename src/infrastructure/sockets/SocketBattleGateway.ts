import { io, Socket } from 'socket.io-client';
import type {
  BattleGateway,
  BattleEndEvent,
  PokemonDefeatedEvent,
  PokemonEnteredEvent,
} from '@/domain/repositories/BattleGateway';
import type { Lobby, TurnRecord } from '@/domain/types/types';

export class SocketBattleGateway implements BattleGateway {
  private socket: Socket | null = null;

  connect(baseUrl: string): Promise<void> {
    if (this.socket?.connected) return Promise.resolve();
    this.socket = io(baseUrl, {
      transports: ['polling', 'websocket'],
      reconnection: true,
      autoConnect: true,
    });
    return new Promise((resolve, reject) => {
      this.socket!.once('connect', () => resolve());
      this.socket!.once('connect_error', (err) => reject(err));
    });
  }

  disconnect(): void {
    this.socket?.disconnect();
    this.socket = null;
  }

  joinLobby(nickname: string, lobbyId?: string): Promise<{ playerId: string; lobbyId: string }> {
    return this.emitWithAck('join_lobby', { nickname, lobbyId });
  }

  assignPokemon(): Promise<void> {
    return this.emitWithAck('assign_pokemon', {});
  }

  ready(): Promise<void> {
    return this.emitWithAck('ready', {});
  }

  attack(moveName?: string): Promise<void> {
    return this.emitWithAck('attack', { moveName });
  }

  resetLobby(lobbyId: string): Promise<void> {
    return this.emitWithAck('reset_lobby', { lobbyId });
  }

  onLobbyStatus(cb: (lobby: Lobby) => void): () => void {
    return this.on('lobby_status', cb);
  }

  onBattleStart(cb: (lobby: Lobby) => void): () => void {
    return this.on('battle_start', cb);
  }

  onTurnResult(cb: (p: { lobby: Lobby; turn: TurnRecord }) => void): () => void {
    return this.on('turn_result', cb);
  }

  onPokemonDefeated(cb: (p: PokemonDefeatedEvent) => void): () => void {
    return this.on('pokemon_defeated', cb);
  }

  onPokemonEntered(cb: (p: PokemonEnteredEvent) => void): () => void {
    return this.on('pokemon_entered', cb);
  }

  onBattleEnd(cb: (p: BattleEndEvent) => void): () => void {
    return this.on('battle_end', cb);
  }

  onError(cb: (p: { code?: string; message: string }) => void): () => void {
    return this.on('error_event', cb);
  }

  private on<T>(event: string, cb: (payload: T) => void): () => void {
    if (!this.socket) throw new Error('Socket not connected');
    this.socket.on(event, cb);
    return () => this.socket?.off(event, cb);
  }

  private emitWithAck<T>(event: string, payload: unknown): Promise<T> {
    if (!this.socket) throw new Error('Socket not connected');
    return new Promise((resolve, reject) => {
      this.socket!.emit(event, payload, (res: { ok: boolean; message?: string } & T) => {
        if (!res?.ok) reject(new Error(res?.message ?? 'Request failed'));
        else resolve(res as T);
      });
    });
  }
}