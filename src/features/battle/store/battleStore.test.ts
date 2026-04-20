import { describe, it, expect, vi, beforeEach } from 'vitest';
import { LobbySchema, TurnRecordSchema } from './battleStore.schemas';

// Mock the SocketBattleGateway module
vi.mock('@/infrastructure/sockets/SocketBattleGateway');

describe('battleStore', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('LobbySchema validation', () => {
    it('accepts valid lobby data', () => {
      const validLobby = {
        id: 'lobby-1',
        status: 'waiting',
        players: [],
        currentTurnPlayerId: null,
        winnerPlayerId: null,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
      };

      const result = LobbySchema.safeParse(validLobby);
      expect(result.success).toBe(true);
    });

    it('rejects lobby data with invalid status', () => {
      const invalidLobby = {
        id: 'lobby-1',
        status: 'invalid_status',
        players: [],
        currentTurnPlayerId: null,
        winnerPlayerId: null,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
      };

      const result = LobbySchema.safeParse(invalidLobby);
      expect(result.success).toBe(false);
    });

    it('rejects lobby data with missing required fields', () => {
      const invalidLobby = {
        id: 'lobby-1',
      };

      const result = LobbySchema.safeParse(invalidLobby);
      expect(result.success).toBe(false);
    });
  });

  describe('TurnRecordSchema validation', () => {
    it('accepts valid turn record', () => {
      const validTurn = {
        turnNumber: 1,
        attackerPlayerId: 'player-1',
        defenderPlayerId: 'player-2',
        attackerPokemonId: 25,
        defenderPokemonId: 1,
        damage: 25,
        defenderHpAfter: 75,
        defenderDefeated: false,
        timestamp: '2024-01-01T00:00:00Z',
      };

      const result = TurnRecordSchema.safeParse(validTurn);
      expect(result.success).toBe(true);
    });

    it('accepts turn record with negative damage (schema does not validate negative numbers)', () => {
      const invalidTurn = {
        turnNumber: 1,
        attackerPlayerId: 'player-1',
        defenderPlayerId: 'player-2',
        attackerPokemonId: 25,
        defenderPokemonId: 1,
        damage: -10,
        defenderHpAfter: 75,
        defenderDefeated: false,
        timestamp: '2024-01-01T00:00:00Z',
      };

      // Note: TurnRecordSchema uses z.number() which accepts negative numbers
      const result = TurnRecordSchema.safeParse(invalidTurn);
      expect(result.success).toBe(true);
    });
  });
});
