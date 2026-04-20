# Design

## Design Tokens

All design tokens are CSS custom properties in `game.css`.

### Colors

```css
:root {
  --ink: #1a1410;
  --cream: #fdf8ee;
  --cream-soft: #f5ecd8;
  --gold: #d4a84b;
  --gold-deep: #a87c1e;
  --crimson: #b23a2a;
  --forest: #2d5a3d;
}
```

### Shadows

```css
:root {
  --shadow: 0 10px 30px rgba(26, 20, 16, 0.25);
  --shadow-lg: 0 24px 60px rgba(26, 20, 16, 0.35);
}
```

### Typography

```css
:root {
  --font-heading: 'Bungee', system-ui, sans-serif;
  --font-body: 'Fraunces', Georgia, serif;
  --font-mono: 'JetBrains Mono', monospace;
}
```

**Font Usage:**
- **Bungee** - Headings, buttons, labels (pixel game aesthetic)
- **Fraunces** - Body text, descriptions
- **JetBrains Mono** - Stats, numbers, technical data

### Pokemon Type Colors

```css
:root {
  --type-normal: #c6c6a7;
  --type-fire: #f5ac78;
  --type-water: #9db7f5;
  --type-electric: #fae078;
  --type-grass: #a7db8d;
  --type-ice: #bce6e6;
  --type-fighting: #d67873;
  --type-poison: #c183c1;
  --type-ground: #ebd69d;
  --type-flying: #c6b7f5;
  --type-psychic: #fa92b2;
  --type-bug: #c6d16e;
  --type-rock: #d1c17d;
  --type-ghost: #a292bc;
  --type-dragon: #a27dfa;
  --type-dark: #a29288;
  --type-steel: #d1d1e0;
  --type-fairy: #f4bdc9;
}
```

### Spacing

```css
:root {
  --space-xs: 0.25rem;
  --space-sm: 0.5rem;
  --space-md: 0.75rem;
  --space-lg: 1rem;
  --space-xl: 1.5rem;
  --space-2xl: 2rem;
}
```

## CSS Conventions

### CSS Modules

All components use `.module.css` files for scoped styling. Import pattern:

```typescript
import styles from './Button.module.css';
```

### BEM Naming

Components follow BEM naming convention:

```css
.block__element--modifier { }
.trainerCard__teamGrid { }
.trainerCard__teamGrid--loading { }
```

### No !important

Use specificity instead of `!important`. Global utilities are defined in `game.css` and are applied with higher specificity via `.game-root`.

### CSS Custom Properties

Always use `var(--token)` not hardcoded values:

```css
/* Good */
color: var(--gold);

/* Bad */
color: #d4a84b;
```

## Global Utilities

These classes are available globally via `game.css`:

```css
.glassCard {
  background: rgba(253, 248, 238, 0.92);
  backdrop-filter: blur(12px) saturate(1.2);
  border: 4px solid var(--ink);
  border-radius: 20px;
  box-shadow: var(--shadow-lg);
}

.game-alert {
  background: var(--crimson);
  color: var(--cream);
  padding: 0.85rem 1.2rem;
  border: 3px solid var(--ink);
  border-radius: 12px;
  font-family: 'Bungee', sans-serif;
}

.game-info {
  text-align: center;
  padding: 2rem;
  font-family: 'Bungee', sans-serif;
  color: var(--gold-deep);
}

.field-error {
  color: var(--crimson);
  font-family: 'Fraunces', serif;
}
```

## Button Styles

Buttons have three variants and are styled globally in `game.css`:

```css
.game-root button {
  font-family: 'Bungee', system-ui, sans-serif;
  cursor: pointer;
  border: 3px solid var(--ink);
  background: var(--cream);
  color: var(--ink);
  padding: 0.75rem 1.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 0 var(--ink), 0 6px 14px rgba(0,0,0,0.2);
  transition: transform 0.08s ease, box-shadow 0.08s ease;
}

.game-root button.primary { background: var(--crimson); color: var(--cream); }
.game-root button.gold { background: var(--gold); }
```

## Input Styles

```css
.game-root input {
  font-family: 'Fraunces', serif;
  font-size: 1.1rem;
  padding: 0.8rem 1rem;
  border: 3px solid var(--ink);
  border-radius: 10px;
  background: var(--cream);
  color: var(--ink);
}

.game-root input:focus { outline: 3px solid var(--gold); outline-offset: 2px; }
```
