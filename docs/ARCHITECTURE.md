# Architecture

The project follows **Clean Architecture** with **Hexagonal/Ports-and-Adapters** pattern and **Atomic Design** for components.

## Layers

```
+-------------------------------------------------------------+
|                        UI LAYER                            |
|  components/ (atoms, molecules, organisms)                  |
|  features/ (pages, hooks)                                  |
+-------------------------------------------------------------+
                              |
                              v
+-------------------------------------------------------------+
|                    DOMAIN LAYER                           |
|  types.ts (entities)                                       |
|  constants.ts (socket events, game constants)              |
|  repositories/BattleGateway.ts (port interface)             |
+-------------------------------------------------------------+
                              |
                              v
+-------------------------------------------------------------+
|                  INFRASTRUCTURE LAYER                      |
|  SocketBattleGateway.ts (socket.io adapter)                |
|  catalogApi.ts (external Pokemon API adapter)              |
|  configStorage.ts (localStorage adapter)                   |
+-------------------------------------------------------------+
```

## Data Flow

1. **UI triggers action** -> via hooks in `features/`
2. **Hooks call Zustand store** -> `useBattleStore`
3. **Store calls BattleGateway port** -> `BattleGateway` interface
4. **BattleGateway implementation** -> `SocketBattleGateway` makes socket calls
5. **Server responds** -> socket events flow back through gateway -> store -> UI

## Ports and Adapters

- **Port**: `BattleGateway` interface (in `domain/repositories/`)
- **Adapter**: `SocketBattleGateway` (in `infrastructure/sockets/`)

The domain does NOT know about sockets. It only knows the interface. This allows easy testing and swapping implementations.

## Project Structure

```
src/
├── quarks/              # Design tokens (colors, spacing, typography)
├── components/
│   ├── atoms/           # Button, Input, Label
│   ├── molecules/       # StatusChip, TrainerCard, ActiveBar, PokeballIndicator
│   └── organisms/       # BattleField, LobbyHeader, BattleLog, GameErrorBoundary
├── features/
│   ├── config/          # Backend URL configuration
│   ├── start/           # Nickname entry
│   ├── lobby/           # Lobby and matchmaking
│   ├── battle/          # Battle arena and turn management
│   └── shared/          # useMusic, PokemonStatsModal
├── infrastructure/
│   ├── sockets/         # SocketBattleGateway (multi-lobby ready)
│   ├── storage/         # configStorage (localStorage)
│   └── api/             # catalogApi
└── domain/
    ├── types/           # Lobby, Player, Pokemon, TurnRecord
    └── repositories/    # BattleGateway port
```

## Key Design Decisions

1. **Zustand for state management** - Lightweight, minimal boilerplate, TypeScript-friendly
2. **Socket.IO Client** - Real-time communication with acknowledgment patterns
3. **CSS Modules + game.css** - Scoped styles with global design tokens
4. **Zod validation** - Runtime schema validation for socket payloads
5. **React 19 + TypeScript strict mode** - Maximum type safety
