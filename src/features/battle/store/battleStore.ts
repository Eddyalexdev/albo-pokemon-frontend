import { create } from 'zustand';
import { z } from 'zod';
import type { BattleGateway } from '@/domain/repositories/BattleGateway';
import type { Lobby } from '@/domain/types/types';
import { SocketBattleGateway } from '@/infrastructure/sockets/SocketBattleGateway';

// --- Zod Schemas for runtime validation of server-sent socket data ---

const PokemonSchema = z.object({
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

const PlayerSchema = z.object({
  id: z.string(),
  socketId: z.string(),
  nickname: z.string(),
  team: z.array(PokemonSchema),
  activeIndex: z.number(),
  ready: z.boolean(),
});

const LobbySchema = z.object({
  id: z.string(),
  status: z.enum(['waiting', 'ready', 'battling', 'finished']),
  players: z.array(PlayerSchema),
  currentTurnPlayerId: z.string().nullable(),
  winnerPlayerId: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

const TurnRecordSchema = z.object({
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

export interface LogEntry {
  id: number;
  kind: 'turn' | 'defeated' | 'entered' | 'battle_start' | 'battle_end' | 'info';
  message: string;
}

interface BattleState {
  // connection
  gateway: BattleGateway;
  connected: boolean;

  // identity
  playerId: string | null;
  lobbyId: string | null;

  // state
  lobby: Lobby | null;
  log: LogEntry[];
  banner: { kind: LogEntry['kind']; message: string } | null;
  error: string | null;

  // actions
  connect(baseUrl: string): Promise<void>;
  joinLobby(nickname: string, lobbyId?: string): Promise<void>;
  assignPokemon(): Promise<void>;
  ready(): Promise<void>;
  attack(): Promise<void>;
  resetLobby(): Promise<void>;
  dismissBanner(): void;
}

const gateway: BattleGateway = new SocketBattleGateway();
let logCounter = 0;
const nextId = (): number => ++logCounter;
let listenersBound = false;
let connectPromise: Promise<void> | null = null;

function pokemonName(lobby: Lobby, playerId: string, pokemonId: number): string {
  const player = lobby.players.find((p) => p.id === playerId);
  const mon = player?.team.find((t) => t.id === pokemonId);
  return mon?.name ?? `Pokémon#${pokemonId}`;
}

function playerNick(lobby: Lobby, playerId: string): string {
  return lobby.players.find((p) => p.id === playerId)?.nickname ?? 'Unknown';
}

function bindListeners(set: (partial: BattleState | Partial<BattleState> | ((state: BattleState) => BattleState | Partial<BattleState>)) => void, _get: () => BattleState) {
  gateway.onLobbyStatus((data) => {
    const result = LobbySchema.safeParse(data);
    if (!result.success) {
      console.error('Invalid lobby data:', result.error);
      set({ error: 'Datos del lobby inválidos' });
      return;
    }
    set({ lobby: result.data });
  });

  gateway.onBattleStart((data) => {
    const result = LobbySchema.safeParse(data);
    if (!result.success) {
      console.error('Invalid lobby data:', result.error);
      set({ error: 'Datos del lobby inválidos' });
      return;
    }
    const lobby = result.data;
    const entry: LogEntry = {
      id: nextId(),
      kind: 'battle_start',
      message: `¡Batalla iniciada! Primer turno: ${playerNick(lobby, lobby.currentTurnPlayerId ?? '')}`,
    };
    set((s) => ({
      lobby,
      log: [...s.log, entry],
      banner: { kind: entry.kind, message: entry.message },
    }));
  });

  gateway.onTurnResult(({ lobby, turn }) => {
    const lobbyResult = LobbySchema.safeParse(lobby);
    if (!lobbyResult.success) {
      console.error('Invalid lobby data:', lobbyResult.error);
      set({ error: 'Datos del lobby inválidos' });
      return;
    }
    const turnResult = TurnRecordSchema.safeParse(turn);
    if (!turnResult.success) {
      console.error('Invalid turn data:', turnResult.error);
      set({ error: 'Datos del turno inválidos' });
      return;
    }
    const entry: LogEntry = {
      id: nextId(),
      kind: 'turn',
      message: `Turno ${turn.turnNumber} · ${pokemonName(lobby, turn.attackerPlayerId, turn.attackerPokemonId)} de ${playerNick(lobby, turn.attackerPlayerId)} → ${pokemonName(lobby, turn.defenderPlayerId, turn.defenderPokemonId)} de ${playerNick(lobby, turn.defenderPlayerId)}: ${turn.damage} dmg (HP ${turn.defenderHpAfter})`,
    };
    set((s) => ({ lobby, log: [...s.log, entry] }));
  });

  gateway.onPokemonDefeated(({ lobby, playerId, pokemonId }) => {
    const result = LobbySchema.safeParse(lobby);
    if (!result.success) {
      console.error('Invalid lobby data:', result.error);
      set({ error: 'Datos del lobby inválidos' });
      return;
    }
    const entry: LogEntry = {
      id: nextId(),
      kind: 'defeated',
      message: `¡${pokemonName(lobby, playerId, pokemonId)} de ${playerNick(lobby, playerId)} fue derrotado!`,
    };
    set((s) => ({
      lobby: result.data,
      log: [...s.log, entry],
      banner: { kind: entry.kind, message: entry.message },
    }));
  });

  gateway.onPokemonEntered(({ lobby, playerId, pokemonId }) => {
    const result = LobbySchema.safeParse(lobby);
    if (!result.success) {
      console.error('Invalid lobby data:', result.error);
      set({ error: 'Datos del lobby inválidos' });
      return;
    }
    const entry: LogEntry = {
      id: nextId(),
      kind: 'entered',
      message: `${playerNick(lobby, playerId)} envía a ${pokemonName(lobby, playerId, pokemonId)}.`,
    };
    set((s) => ({
      lobby: result.data,
      log: [...s.log, entry],
      banner: { kind: entry.kind, message: entry.message },
    }));
  });

  gateway.onBattleEnd(({ lobby, winnerPlayerId }) => {
    const result = LobbySchema.safeParse(lobby);
    if (!result.success) {
      console.error('Invalid lobby data:', result.error);
      set({ error: 'Datos del lobby inválidos' });
      return;
    }
    const entry: LogEntry = {
      id: nextId(),
      kind: 'battle_end',
      message: `¡${playerNick(lobby, winnerPlayerId)} gana la batalla!`,
    };
    set((s) => ({
      lobby: result.data,
      log: [...s.log, entry],
      banner: { kind: entry.kind, message: entry.message },
    }));
  });

  gateway.onError(({ message }) => set({ error: message }));
}

export const useBattleStore = create<BattleState>((set, get) => ({
  gateway,
  connected: false,
  playerId: null,
  lobbyId: null,
  lobby: null,
  log: [],
  banner: null,
  error: null,

  async connect(baseUrl: string) {
    if (get().connected) return;
    if (connectPromise) return connectPromise;
    connectPromise = (async () => {
      await gateway.connect(baseUrl);
      set({ connected: true });
      if (listenersBound) return;
      listenersBound = true;
      bindListeners(set, get);
    })();
    return connectPromise;
  },

  async joinLobby(nickname: string, lobbyId?: string) {
    try {
      const res = await gateway.joinLobby(nickname, lobbyId);
      set({ playerId: res.playerId, lobbyId: res.lobbyId, log: [], banner: null, error: null });
    } catch (err) {
      set({ error: err instanceof Error ? err.message : 'Error joining lobby' });
    }
  },

  async assignPokemon() {
    try {
      await gateway.assignPokemon();
    } catch (err) {
      set({ error: err instanceof Error ? err.message : 'Error assigning Pokemon' });
    }
  },

  async ready() {
    try {
      await gateway.ready();
    } catch (err) {
      set({ error: err instanceof Error ? err.message : 'Error readying up' });
    }
  },

  async attack() {
    const { lobby, playerId } = get();
    if (lobby?.currentTurnPlayerId !== playerId) {
      set({ error: 'Not your turn' });
      return;
    }
    try {
      await gateway.attack();
    } catch (err) {
      set({ error: err instanceof Error ? err.message : 'Attack failed' });
    }
  },

  async resetLobby() {
    const { lobbyId } = get();
    if (!lobbyId) return;
    try {
      await gateway.resetLobby(lobbyId);
      set({ playerId: null, lobbyId: null, lobby: null, log: [], banner: null, error: null });
    } catch (err) {
      set({ error: err instanceof Error ? err.message : 'Error resetting lobby' });
    }
  },

  dismissBanner() {
    set({ banner: null });
  },
}));
