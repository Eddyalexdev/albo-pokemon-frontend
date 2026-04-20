# Components

## Atomic Design Hierarchy

```
atoms/          (indivisible UI units)
├── Button      (variants: default, primary, gold | sizes: md, lg)
├── Input       (text input with validation)
└── Label       (form label)

molecules/      (simple combinations)
├── StatusChip          (ready/waiting/battling indicator)
├── TrainerCard         (player card with team grid)
├── ActiveBar           (HP/status bar)
├── PokeballIndicator   (visual indicator)
└── PokemonStatsModal   (stats popup on click)

organisms/      (complex UI sections)
├── BattleField      (pokemon display + platform)
├── BattleLog        (scrollable battle log)
├── LobbyHeader      (status + music toggle)
└── GameErrorBoundary (error wrapper)

features/        (page-level with business logic)
├── config/      (backend URL setup)
├── start/       (nickname entry)
├── lobby/       (waiting room + matchmaking)
└── battle/      (battle arena)
```

## Component Responsibilities

| Component | Responsibility |
|-----------|----------------|
| `Button` | Pure UI, variants via CSS modules |
| `Input` | Controlled input with error state |
| `StatusChip` | Visual indicator for lobby/battle status |
| `TrainerCard` | Displays player + team grid, handles click for stats |
| `ActiveBar` | HP bar with current/max HP display |
| `PokeballIndicator` | Visual representation of team Pokemon |
| `PokemonStatsModal` | Stats popup showing Pokemon details |
| `BattleField` | Shows opponent/self Pokemon with animations |
| `BattleLog` | Scrollable log of battle events |
| `LobbyHeader` | Header with status and music toggle |
| `GameErrorBoundary` | Error wrapper for graceful error handling |
| `useLobby` | Business logic: connect, join, auto-assign |
| `useBattle` | Battle state selectors and actions |
| `battleStore` | Zustand store, socket handling, validation |

## Component Details

### Atoms

**Button**
```typescript
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary' | 'gold';
  size?: 'md' | 'lg';
  children: ReactNode;
}
```
Pure UI component. Variants are `default`, `primary` (crimson), and `gold`. Sizes are `md` and `lg`.

**Input**
Controlled text input with validation error state support.

**Label**
Form label component for accessibility.

### Molecules

**TrainerCard**
Displays a player and their team of 3 Pokemon. Features:
- Team grid with PokemonTile for each Pokemon
- Ready/Eligiendo status chip
- Click on Pokemon to view stats modal
- Loading skeleton state

**PokemonStatsModal**
Popup showing detailed Pokemon stats:
- HP, Attack, Defense, Speed with bar visualizations
- Type badges
- Sprite display

**ActiveBar**
HP bar showing current Pokemon's health with status indication.

**PokeballIndicator**
Visual row of Pokeballs showing team status (alive/defeated).

**StatusChip**
Small chip showing status text with appropriate coloring.

### Organisms

**BattleField**
Main battle display showing:
- Player info (nickname, alive count)
- Active Pokemon sprite on platform
- ActiveBar for HP
- PokeballIndicator for team

**BattleLog**
Scrollable container displaying battle events with different entry types.

**LobbyHeader**
Header component for lobby page with:
- Lobby status display
- Music toggle button

**GameErrorBoundary**
React error boundary wrapper for graceful error handling.

## File Structure

```
src/components/
├── atoms/
│   ├── Button/
│   │   ├── Button.tsx
│   │   ├── Button.module.css
│   │   └── index.ts
│   ├── Input/
│   └── Label/
├── molecules/
│   ├── StatusChip/
│   ├── TrainerCard/
│   ├── ActiveBar/
│   ├── PokeballIndicator/
│   └── PokemonStatsModal/
├── organisms/
│   ├── BattleField/
│   ├── BattleLog/
│   ├── LobbyHeader/
│   └── GameErrorBoundary/
└── index.ts
```
