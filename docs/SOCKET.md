# Socket

## Client to Server Events

| Event | Payload | Response |
|-------|---------|----------|
| `join_lobby` | `{ nickname: string, lobbyId?: string }` | `{ playerId: string, lobbyId: string }` |
| `assign_pokemon` | `{}` | void |
| `ready` | `{}` | void |
| `attack` | `{}` | void |
| `reset_lobby` | `{ lobbyId: string }` | void |

## Server to Client Events

| Event | Payload |
|-------|---------|
| `lobby_status` | `Lobby` (full state) |
| `battle_start` | `Lobby` (when both players ready) |
| `turn_result` | `{ lobby: Lobby, turn: TurnRecord }` |
| `pokemon_defeated` | `{ lobby: Lobby, playerId: string, pokemonId: number }` |
| `pokemon_entered` | `{ lobby: Lobby, playerId: string, pokemonId: number }` |
| `battle_end` | `{ lobby: Lobby, winnerPlayerId: string }` |
| `error_event` | `{ code?: string, message: string }` |

## Validation

All socket data is validated using **Zod schemas** at runtime in `battleStore.ts`. If validation fails, the store sets an error state and logs to console.

```typescript
// features/battle/store/battleStore.schemas.ts

export const PokemonSchema = z.object({
  id: z.number(),
  name: z.string(),
  type: z.array(z.string()),
  hp: z.number(),
  maxHp: z.number(),
  attack: z.number(),
  defense: z.number(),
  speed: z.number(),
  sprite: z.string(),
  defeated: z.boolean(),
});

export const PlayerSchema = z.object({
  id: z.string(),
  socketId: z.string(),
  nickname: z.string(),
  team: z.array(PokemonSchema),
  activeIndex: z.number(),
  ready: z.boolean(),
});

export const LobbySchema = z.object({
  id: z.string(),
  status: z.enum(['waiting', 'ready', 'battling', 'finished']),
  players: z.array(PlayerSchema),
  currentTurnPlayerId: z.string().nullable(),
  winnerPlayerId: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const TurnRecordSchema = z.object({
  turnNumber: z.number(),
  attackerPlayerId: z.string(),
  defenderPlayerId: z.string(),
  attackerPokemonId: z.number(),
  defenderPokemonId: z.number(),
  damage: z.number(),
  defenderHpAfter: z.number(),
  defenderDefeated: z.boolean(),
  timestamp: z.string(),
});
```

## Socket Event Constants

```typescript
// domain/constants.ts

export const SOCKET_EVENTS = {
  // Client -> Server
  JOIN_LOBBY: 'join_lobby',
  ASSIGN_POKEMON: 'assign_pokemon',
  READY: 'ready',
  ATTACK: 'attack',
  RESET_LOBBY: 'reset_lobby',

  // Server -> Client
  LOBBY_STATUS: 'lobby_status',
  BATTLE_START: 'battle_start',
  TURN_RESULT: 'turn_result',
  POKEMON_DEFEATED: 'pokemon_defeated',
  POKEMON_ENTERED: 'pokemon_entered',
  BATTLE_END: 'battle_end',
  ERROR_EVENT: 'error_event',
} as const;
```

## BattleGateway Interface

The domain defines a port interface that abstracts socket communication:

```typescript
// domain/repositories/BattleGateway.ts

export interface BattleGateway {
  connect(baseUrl: string): Promise<void>;
  disconnect(): void;
  joinLobby(nickname: string, lobbyId?: string): Promise<{ playerId: string; lobbyId: string }>;
  assignPokemon(): Promise<void>;
  ready(): Promise<void>;
  attack(): Promise<void>;
  resetLobby(lobbyId: string): Promise<void>;
  onLobbyStatus(cb: (lobby: Lobby) => void): () => void;
  onBattleStart(cb: (lobby: Lobby) => void): () => void;
  onTurnResult(cb: (p: { lobby: Lobby; turn: TurnRecord }) => void): () => void;
  onPokemonDefeated(cb: (p: PokemonDefeatedEvent) => void): () => void;
  onPokemonEntered(cb: (p: PokemonEnteredEvent) => void): () => void;
  onBattleEnd(cb: (p: BattleEndEvent) => void): () => void;
  onError(cb: (p: { code?: string; message: string }) => void): () => void;
}
```

## Socket Implementation

```typescript
// infrastructure/sockets/SocketBattleGateway.ts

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

  // ... event handlers using emitWithAck pattern
  // Acknowledgment: server responds with { ok: boolean, message?: string }
}
```
