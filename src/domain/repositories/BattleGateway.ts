import type { Lobby, TurnRecord } from '@/domain/types/types';

export interface BattleEndEvent {
  lobby: Lobby;
  winnerPlayerId: string;
}

export interface PokemonDefeatedEvent {
  lobby: Lobby;
  playerId: string;
  pokemonId: number;
}

export interface PokemonEnteredEvent {
  lobby: Lobby;
  playerId: string;
  pokemonId: number;
}

export interface BattleGateway {
  connect(baseUrl: string): Promise<void>;
  disconnect(): void;
  joinLobby(nickname: string, lobbyId?: string): Promise<{ playerId: string; lobbyId: string }>;
  assignPokemon(): Promise<void>;
  ready(): Promise<void>;
  attack(moveName?: string): Promise<void>;
  resetLobby(lobbyId: string): Promise<void>;
  onLobbyStatus(cb: (lobby: Lobby) => void): () => void;
  onBattleStart(cb: (lobby: Lobby) => void): () => void;
  onTurnResult(cb: (p: { lobby: Lobby; turn: TurnRecord }) => void): () => void;
  onPokemonDefeated(cb: (p: PokemonDefeatedEvent) => void): () => void;
  onPokemonEntered(cb: (p: PokemonEnteredEvent) => void): () => void;
  onBattleEnd(cb: (p: BattleEndEvent) => void): () => void;
  onError(cb: (p: { code?: string; message: string }) => void): () => void;
}