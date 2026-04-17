export type LobbyStatus = 'waiting' | 'ready' | 'battling' | 'finished';

export interface Move {
  name: string;
  power: number;
  accuracy: number;
  type: string;
}

export interface Pokemon {
  id: number;
  name: string;
  type: string[];
  hp: number;
  maxHp: number;
  attack: number;
  defense: number;
  speed: number;
  sprite: string;
  defeated: boolean;
  moves: Move[];
}

export interface Player {
  id: string;
  socketId: string;
  nickname: string;
  team: Pokemon[];
  activeIndex: number;
  ready: boolean;
}

export interface Lobby {
  id: string;
  status: LobbyStatus;
  players: Player[];
  currentTurnPlayerId: string | null;
  winnerPlayerId: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface TurnRecord {
  turnNumber: number;
  attackerPlayerId: string;
  defenderPlayerId: string;
  attackerPokemonId: number;
  defenderPokemonId: number;
  damage: number;
  defenderHpAfter: number;
  defenderDefeated: boolean;
  timestamp: string;
}

export interface CatalogItem {
  id: number;
  name: string;
}