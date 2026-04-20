# Entities

## Entity Relationships

```
Lobby
├── id: string
├── status: LobbyStatus
├── players: Player[]
├── currentTurnPlayerId: string | null
├── winnerPlayerId: string | null
├── createdAt: string
└── updatedAt: string

Player
├── id: string
├── socketId: string
├── nickname: string
├── team: Pokemon[]
├── activeIndex: number (index of active Pokemon in team)
└── ready: boolean

Pokemon
├── id: number
├── name: string
├── type: string[] (e.g. ["Fire", "Flying"])
├── hp: number (current HP)
├── maxHp: number
├── attack: number
├── defense: number
├── speed: number
├── sprite: string (URL to animated sprite)
└── defeated: boolean

TurnRecord
├── turnNumber: number
├── attackerPlayerId: string
├── defenderPlayerId: string
├── attackerPokemonId: number
├── defenderPokemonId: number
├── damage: number
├── defenderHpAfter: number
├── defenderDefeated: boolean
└── timestamp: string

LogEntry (frontend only)
├── id: number
├── kind: 'turn' | 'defeated' | 'entered' | 'battle_start' | 'battle_end' | 'info'
└── message: string

LobbyStatus = 'waiting' | 'ready' | 'battling' | 'finished'
```

## Type Definitions

```typescript
// domain/types/types.ts

export type LobbyStatus = 'waiting' | 'ready' | 'battling' | 'finished';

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
```

## Game Constants

```typescript
// domain/constants.ts

export const GAME = {
  TEAM_SIZE: 3,
  HP_STAT_MAX: 200,
  ATTACK_STAT_MAX: 180,
  DEFENSE_STAT_MAX: 180,
  SPEED_STAT_MAX: 180,
} as const;
```

## Pokemon Type Colors

All 18 Pokemon types are defined as CSS custom properties in `game.css`:

```css
--type-normal: #c6c6a7;
--type-fire: #f5ac78;
--type-water: #9db7f5;
--type-electric: #fae078;
--type-grass: #a7db8d;
--type-ice: #bce6e6;
--type-fighting: #d67873;
--type-poison: #c183c1;
--type-ground: #ebd69d;
--type-flying: #c6b7f5;
--type-psychic: #fa92b2;
--type-bug: #c6d16e;
--type-rock: #d1c17d;
--type-ghost: #a292bc;
--type-dragon: #a27dfa;
--type-dark: #a29288;
--type-steel: #d1d1e0;
--type-fairy: #f4bdc9;
```
