import { create } from 'zustand';
import type { BattleGateway } from '@/domain/repositories/BattleGateway';
import type { Lobby, Player, TurnRecord } from '@/domain/types/types';
import { SocketBattleGateway } from '@/infrastructure/sockets/SocketBattleGateway';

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
  attack(moveName?: string): Promise<void>;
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

function bindListeners(set: (partial: BattleState | Partial<BattleState> | ((state: BattleState) => BattleState | Partial<BattleState>)) => void, get: () => BattleState) {
  gateway.onLobbyStatus((lobby) => set({ lobby }));

  gateway.onBattleStart((lobby) => {
    const entry: LogEntry = {
      id: nextId(),
      kind: 'battle_start',
      message: `⚔ Battle started! First turn: ${playerNick(lobby, lobby.currentTurnPlayerId ?? '')}`,
    };
    set((s) => ({
      lobby,
      log: [...s.log, entry],
      banner: { kind: entry.kind, message: entry.message },
    }));
  });

  gateway.onTurnResult(({ lobby, turn }) => {
    const entry: LogEntry = {
      id: nextId(),
      kind: 'turn',
      message: `Turn ${turn.turnNumber} · ${playerNick(lobby, turn.attackerPlayerId)}'s ${pokemonName(lobby, turn.attackerPlayerId, turn.attackerPokemonId)} → ${playerNick(lobby, turn.defenderPlayerId)}'s ${pokemonName(lobby, turn.defenderPlayerId, turn.defenderPokemonId)}: ${turn.damage} dmg (HP ${turn.defenderHpAfter})`,
    };
    set((s) => ({ lobby, log: [...s.log, entry] }));
  });

  gateway.onPokemonDefeated(({ lobby, playerId, pokemonId }) => {
    const entry: LogEntry = {
      id: nextId(),
      kind: 'defeated',
      message: `💥 ${playerNick(lobby, playerId)}'s ${pokemonName(lobby, playerId, pokemonId)} was defeated!`,
    };
    set((s) => ({
      lobby,
      log: [...s.log, entry],
      banner: { kind: entry.kind, message: entry.message },
    }));
  });

  gateway.onPokemonEntered(({ lobby, playerId, pokemonId }) => {
    const entry: LogEntry = {
      id: nextId(),
      kind: 'entered',
      message: `✨ ${playerNick(lobby, playerId)} sent out ${pokemonName(lobby, playerId, pokemonId)}!`,
    };
    set((s) => ({
      lobby,
      log: [...s.log, entry],
      banner: { kind: entry.kind, message: entry.message },
    }));
  });

  gateway.onBattleEnd(({ lobby, winnerPlayerId }) => {
    const entry: LogEntry = {
      id: nextId(),
      kind: 'battle_end',
      message: `🏆 ${playerNick(lobby, winnerPlayerId)} wins the battle!`,
    };
    set((s) => ({
      lobby,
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
    const res = await gateway.joinLobby(nickname, lobbyId);
    set({ playerId: res.playerId, lobbyId: res.lobbyId, log: [], banner: null, error: null });
  },

  async assignPokemon() {
    await gateway.assignPokemon();
  },

  async ready() {
    await gateway.ready();
  },

  async attack(moveName?: string) {
    const { lobby, playerId } = get();
    if (lobby?.currentTurnPlayerId !== playerId) {
      set({ error: 'Not your turn' });
      return;
    }
    await gateway.attack(moveName);
  },

  async resetLobby() {
    const { lobbyId } = get();
    if (!lobbyId) return;
    await gateway.resetLobby(lobbyId);
    set({ playerId: null, lobbyId: null, lobby: null, log: [], banner: null, error: null });
  },

  dismissBanner() {
    set({ banner: null });
  },
}));
