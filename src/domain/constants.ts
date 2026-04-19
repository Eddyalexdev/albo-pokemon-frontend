// Socket events (matching backend protocol)
export const SOCKET_EVENTS = {
  // Client → Server
  JOIN_LOBBY: 'join_lobby',
  ASSIGN_POKEMON: 'assign_pokemon',
  READY: 'ready',
  ATTACK: 'attack',
  RESET_LOBBY: 'reset_lobby',

  // Server → Client
  LOBBY_STATUS: 'lobby_status',
  BATTLE_START: 'battle_start',
  TURN_RESULT: 'turn_result',
  POKEMON_DEFEATED: 'pokemon_defeated',
  POKEMON_ENTERED: 'pokemon_entered',
  BATTLE_END: 'battle_end',
  ERROR_EVENT: 'error_event',
} as const;

// Lobby status values
export const LOBBY_STATUS = {
  WAITING: 'waiting',
  READY: 'ready',
  BATTLING: 'battling',
  FINISHED: 'finished',
} as const;

// Game constants
export const GAME = {
  TEAM_SIZE: 3,
  HP_STAT_MAX: 200,
  ATTACK_STAT_MAX: 180,
  DEFENSE_STAT_MAX: 180,
  SPEED_STAT_MAX: 180,
} as const;