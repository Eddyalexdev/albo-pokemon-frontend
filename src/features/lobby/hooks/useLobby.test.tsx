import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { useLobby } from './useLobby';
import { useBattleStore } from '@/features/battle/store';
import { configStorage } from '@/infrastructure/storage/configStorage';

// Create mock functions
const mockConnect = vi.fn();
const mockJoinLobby = vi.fn();
const mockAssignPokemon = vi.fn();
const mockReady = vi.fn();

// Setup mocks
vi.mock('@/infrastructure/storage/configStorage', () => ({
  configStorage: {
    getBaseUrl: vi.fn(),
    getNickname: vi.fn(),
  },
}));

vi.mock('@/features/shared/useMusic', () => ({
  useMusic: vi.fn(() => ({ muted: false, toggle: vi.fn() })),
}));

vi.mock('@/features/battle/store', () => ({
  useBattleStore: vi.fn(() => ({
    connect: mockConnect,
    connected: false,
    joinLobby: mockJoinLobby,
    assignPokemon: mockAssignPokemon,
    ready: mockReady,
    lobby: null,
    playerId: null,
    error: null,
  })),
}));

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: vi.fn(() => mockNavigate),
  };
});

const mockNavigate = vi.fn();

const defaultMockStore = () => ({
  connect: mockConnect,
  connected: false,
  joinLobby: mockJoinLobby,
  assignPokemon: mockAssignPokemon,
  ready: mockReady,
  lobby: null,
  playerId: null,
  error: null,
});

beforeEach(() => {
  vi.clearAllMocks();
  mockNavigate.mockClear();
  vi.mocked(configStorage.getBaseUrl).mockReturnValue('http://localhost:3000');
  vi.mocked(configStorage.getNickname).mockReturnValue('TestPlayer');
  vi.mocked(useBattleStore).mockReturnValue(defaultMockStore());
});

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <MemoryRouter initialEntries={['/lobby']}>{children}</MemoryRouter>
);

describe('useLobby', () => {
  describe('redirects', () => {
    it('redirects to /config when no baseUrl', () => {
      vi.mocked(configStorage.getBaseUrl).mockReturnValue(null);

      renderHook(() => useLobby(), { wrapper });

      expect(mockNavigate).toHaveBeenCalledWith('/config');
    });

    it('redirects to / when no nickname', () => {
      vi.mocked(configStorage.getNickname).mockReturnValue(null);

      renderHook(() => useLobby(), { wrapper });

      expect(mockNavigate).toHaveBeenCalledWith('/');
    });
  });

  describe('canReady logic', () => {
    it('canReady is true only when team.length === 3 && !ready', () => {
      vi.mocked(useBattleStore).mockReturnValue({
        ...defaultMockStore(),
        connected: true,
        playerId: 'p1',
        lobby: {
          id: 'l1',
          status: 'waiting',
          players: [
            {
              id: 'p1',
              socketId: 's1',
              nickname: 'TestPlayer',
              team: [
                { id: 1, name: 'Pikachu', type: ['Electric'], hp: 100, maxHp: 100, attack: 50, defense: 50, speed: 80, sprite: '', defeated: false },
                { id: 2, name: 'Bulbasaur', type: ['Grass'], hp: 100, maxHp: 100, attack: 50, defense: 50, speed: 50, sprite: '', defeated: false },
                { id: 3, name: 'Charmander', type: ['Fire'], hp: 100, maxHp: 100, attack: 50, defense: 50, speed: 60, sprite: '', defeated: false },
              ],
              activeIndex: 0,
              ready: false,
            },
          ],
          currentTurnPlayerId: null,
          winnerPlayerId: null,
          createdAt: '',
          updatedAt: '',
        },
      });

      const { result } = renderHook(() => useLobby(), { wrapper });
      expect(result.current.canReady).toBe(true);
    });

    it('canReady is false when player is already ready', () => {
      vi.mocked(useBattleStore).mockReturnValue({
        ...defaultMockStore(),
        connected: true,
        playerId: 'p1',
        lobby: {
          id: 'l1',
          status: 'waiting',
          players: [
            {
              id: 'p1',
              socketId: 's1',
              nickname: 'TestPlayer',
              team: [
                { id: 1, name: 'Pikachu', type: ['Electric'], hp: 100, maxHp: 100, attack: 50, defense: 50, speed: 80, sprite: '', defeated: false },
                { id: 2, name: 'Bulbasaur', type: ['Grass'], hp: 100, maxHp: 100, attack: 50, defense: 50, speed: 50, sprite: '', defeated: false },
                { id: 3, name: 'Charmander', type: ['Fire'], hp: 100, maxHp: 100, attack: 50, defense: 50, speed: 60, sprite: '', defeated: false },
              ],
              activeIndex: 0,
              ready: true,
            },
          ],
          currentTurnPlayerId: null,
          winnerPlayerId: null,
          createdAt: '',
          updatedAt: '',
        },
      });

      const { result } = renderHook(() => useLobby(), { wrapper });
      expect(result.current.canReady).toBe(false);
    });
  });

  describe('handleReady', () => {
    it('calls ready() when handleReady is called', () => {
      const mockReadyFn = vi.fn();
      vi.mocked(useBattleStore).mockReturnValue({
        ...defaultMockStore(),
        connected: true,
        playerId: 'p1',
        ready: mockReadyFn,
        lobby: {
          id: 'l1',
          status: 'waiting',
          players: [
            {
              id: 'p1',
              socketId: 's1',
              nickname: 'TestPlayer',
              team: [
                { id: 1, name: 'Pikachu', type: ['Electric'], hp: 100, maxHp: 100, attack: 50, defense: 50, speed: 80, sprite: '', defeated: false },
              ],
              activeIndex: 0,
              ready: false,
            },
          ],
          currentTurnPlayerId: null,
          winnerPlayerId: null,
          createdAt: '',
          updatedAt: '',
        },
      });

      const { result } = renderHook(() => useLobby(), { wrapper });

      result.current.handleReady();

      expect(mockReadyFn).toHaveBeenCalledTimes(1);
    });
  });
});
