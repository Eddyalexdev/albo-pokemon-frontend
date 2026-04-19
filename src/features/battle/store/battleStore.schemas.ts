import { z } from 'zod';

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