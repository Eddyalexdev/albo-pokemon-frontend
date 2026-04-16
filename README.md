# albo-pokemon-frontend

```
                                          .
                                        ./
                              ..      ./
                            .:. ::`:`.:.
                          .::. ::  :  ::.:.
                        .::`:: ::  :  : ::`:.
                      .:::. ::`:.:-:  :`-: ::.
                    .::::. ::`:.-.:::..::. ::.
                  .::::::. ::`:(::`:|:|:):: ::.
                .::::::. :: ::/  :!   :!\  : ::
              .:: :::: :: ::/  /:|\   /:|:\  : :
            .::. ::::: ::/  /:/ `\   /:` \`\  : .
          .::. :. `::::/  /:/    \  /:    `\  :
        .::. :.   `::/: /:/      \/:/      `\ :
      .::`::.`.    `::/ /:        V        :\:
    .::. :.::.`.   `::/:/                   :\:
  .::. ::.:::.:.`. `::/:                   : `\:
.::`::. ::.:.`:.`. .::/         n          :  `:
:...::...::::.`:..::/        ____|____      :   :
:..::....::.::`..::/       /   /   /\      :   :
:\::.:::.:::.:.:::/        |   |   |  |     :   /
 \`. `:`..::.::`::/   _____/    |   |  |_____:  /
  `._`.__`:_`./   /\   /      /    |  |      / /
    `.  .   /   /___\ |  ___/     _/   |_____/_/
              /_/    \_________/

         ⚔️ Pokémon Stadium Lite ⚔️
```

Battle against another trainer in real-time. Pick your team, attack, and become the champion.

## Tech Stack

- React 19 + TypeScript (strict mode)
- Vite 6
- Zustand (state management)
- Socket.IO Client (real-time battle)
- CSS Modules + game.css (styling)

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

## Features

- Real-time multiplayer battles via WebSocket
- Automatic team assignment (3 random Pokémon)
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
- Defeated Pokémon are replaced automatically
- Battle ends when one player has no Pokémon left

## Environment

The frontend expects the backend to be running on the configured URL. No build-time environment variables are required — the URL is configurable at runtime through the UI.

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm preview` | Preview production build |
| `pnpm lint` | Run ESLint |

## License

MIT