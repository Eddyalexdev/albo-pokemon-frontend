# albo pokemon frontend by Eddy

[![CI](https://github.com/Eddyalexdev/albo-pokemon-frontend/workflows/CI/badge.svg)](https://github.com/Eddyalexdev/albo-pokemon-frontend/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

![Pokemon Stadium Lite](./public/screenshot.png)
Battle against another trainer in real-time. Pick your team, attack, and become the champion.

## Documentation

- [Architecture](./docs/ARCHITECTURE.md) - System design, layers, data flow
- [Flow](./docs/FLOW.md) - User flows and sequence diagrams
- [Entities](./docs/ENTITIES.md) - Domain types and their relationships
- [Socket](./docs/SOCKET.md) - WebSocket events between client and server
- [Components](./docs/COMPONENTS.md) - Atomic design hierarchy
- [Design](./docs/DESIGN.md) - Design system (colors, tokens, CSS conventions)
- [Testing](./docs/TESTING.md) - Test strategy and coverage

## Tech Stack

- React 19 + TypeScript (strict mode)
- Vite 6
- Zustand (state management)
- Socket.IO Client (real-time battle)
- CSS Modules + game.css (styling)
- Vitest + Testing Library (testing)

## Setup

```bash
# install dependencies
pnpm install

# development
pnpm dev

# production build
pnpm build
```

## Project Structure

```
src/
├── quarks/              # Design tokens (colors, spacing, typography)
├── components/
│   ├── atoms/           # Button, Input, Label
│   ├── molecules/       # StatusChip, TrainerCard, ActiveBar, PokeballIndicator, PokemonStatsModal
│   └── organisms/       # BattleField, LobbyHeader, BattleLog, GameErrorBoundary
├── features/
│   ├── config/          # Backend URL configuration
│   ├── start/           # Nickname entry
│   ├── lobby/           # Lobby and matchmaking
│   └── battle/          # Battle arena and turn management
├── infrastructure/
│   ├── sockets/         # SocketBattleGateway (multi-lobby ready)
│   ├── storage/         # configStorage (localStorage)
│   └── api/             # catalogApi
├── domain/
│   ├── types/           # Lobby, Player, Pokemon, TurnRecord
│   ├── constants.ts     # Socket events, game constants
│   └── repositories/     # BattleGateway port
└── test/
    └── setup.ts         # Test setup (jest-dom matchers)
```

## Features

- Real-time multiplayer battles via WebSocket
- Automatic team assignment (3 random Pokemon)
- Turn-based combat with Speed stat deciding first turn
- HP tracking and defeat detection
- Pokemon stats modal on click
- Background music with mute toggle
- Error boundary for graceful error handling
- Multi-lobby support (backend handles concurrent rooms)

## Backend Connection

On first launch, enter your backend URL (e.g. `http://192.168.1.100:8080`). The URL is stored in localStorage and used for all socket connections.

## Battle Rules

- First turn: highest Speed stat wins
- Damage: `attacker.attack - defender.defense` (minimum 1)
- Defeated Pokemon are replaced automatically
- Battle ends when one player has no Pokemon left

## Environment

The frontend expects the backend to be running on the configured URL. No build-time environment variables are required -- the URL is configurable at runtime through the UI.

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm preview` | Preview production build |
| `pnpm lint` | Run ESLint |
| `pnpm test` | Run tests in watch mode |
| `pnpm test -- --run` | Run tests once |
| `pnpm test:coverage` | Run tests with coverage report |

## License

MIT
