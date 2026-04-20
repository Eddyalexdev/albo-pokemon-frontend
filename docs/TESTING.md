# Testing

## Stack

- **Vitest** - Test runner (fast, Vite-native)
- **Testing Library** - React component testing
- **MSW** - HTTP mocking for API tests

## Running Tests

```bash
# Run tests in watch mode
pnpm test

# Run tests once
pnpm test -- --run

# Run tests with coverage report
pnpm test:coverage
```

## Test Structure

```
src/
├── test/
│   └── setup.ts          # Jest DOM matchers setup
├── features/
│   ├── battle/
│   │   └── store/
│   │       └── battleStore.test.ts    # Zustand store tests
│   ├── config/
│   │   └── hooks/
│   │       └── useConfig.test.ts       # URL validation tests
│   └── lobby/
│       └── hooks/
│           └── useLobby.test.tsx       # Lobby hook tests
└── components/
    ├── molecules/
    │   └── PokemonStatsModal/
    │       └── PokemonStatsModal.test.tsx
    └── organisms/
        └── BattleLog/
            └── BattleLog.test.tsx
```

## Coverage

### battleStore.test.ts

Tests the Zustand battle store with mocked SocketBattleGateway.

| What is tested |
|----------------|
| Zod schema validation rejects invalid lobby data |
| Zod schema validation rejects invalid turn records |
| Error state is set when validation fails |

### useLobby.test.tsx

Tests the lobby hook behavior with MemoryRouter.

| What is tested |
|----------------|
| Redirects to /config when no baseUrl |
| Redirects to / when no nickname |
| CanReady is true only with team.length === 3 && !ready |
| handleReady calls the ready action |

### useConfig.test.ts

Tests URL validation in the config hook.

| What is tested |
|----------------|
| Empty URL returns error |
| URL without protocol (no http) returns error |
| URL without protocol (no https) returns error |
| Invalid URL structure returns error |
| Valid URL is saved and navigates |
| URL is trimmed before saving |

### PokemonStatsModal.test.tsx

Tests the Pokemon stats modal component.

| What is tested |
|----------------|
| Renders Pokemon name, sprite, types and stats |
| Close button calls onClose |
| Escape key calls onClose |
| Click on backdrop calls onClose |

### BattleLog.test.tsx

Tests the battle log component.

| What is tested |
|----------------|
| Empty state shows "Esperando accion..." |
| Renders log entries with correct CSS class per kind |
| Turn entries get --turn variant |
| Defeated entries get --defeated variant |
| Battle start entries get --battle-start variant |

## Mocking Strategy

### SocketGateway

The SocketBattleGateway is mocked at the import level:

```typescript
vi.mock('@/infrastructure/sockets/SocketBattleGateway');

const mockGateway = {
  connect: vi.fn().mockResolvedValue(undefined),
  joinLobby: vi.fn().mockResolvedValue({ playerId: 'p1', lobbyId: 'l1' }),
  onLobbyStatus: vi.fn().mockReturnValue(() => {}),
  // ... all methods
};
```

### localStorage

The configStorage module is mocked to control URL and nickname state:

```typescript
vi.mock('@/infrastructure/storage/configStorage', () => ({
  configStorage: {
    getBaseUrl: vi.fn().mockReturnValue('http://localhost:8080'),
    getNickname: vi.fn().mockReturnValue('Trainer'),
    setBaseUrl: vi.fn(),
    setNickname: vi.fn(),
  },
}));
```

## Guidelines

1. **Test behavior, not implementation** - Focus on what the code does, not how
2. **Independent tests** - Each test should run in isolation
3. **Descriptive names** - Test names should clearly describe what they verify
4. **Arrange-Act-Assert** - Follow the AAA pattern for test structure

## CI Integration

Tests run automatically on every push and PR via GitHub Actions. The deploy job only runs if all tests pass.

```
push/PR to master:
  1. TypeScript check (tsc --noEmit)
  2. ESLint
  3. Tests (vitest --run)
  4. Build + Deploy (only if above pass)
```
