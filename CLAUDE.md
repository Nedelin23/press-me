# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A React/TypeScript web game where players press only correctly spelled "Press me" buttons while avoiding near-identical misspellings ("presss me", "prees me", "Pres me", etc.). Players have 3 lives and a 5-second timer per level.

## Development Commands

- `npm run dev` — Start Vite dev server
- `npm run build` — Production build
- `npm run lint` — Run ESLint

## Architecture

**State lives in `App.tsx`**: `gameState` (string union `'home' | 'level1'`) and `lives` (number) are held at the top level and passed as props. New levels require adding a new union member and a conditional render in `App.tsx`.

**Styling**: All game styles are in `src/App.css`. Global resets are in `src/index.css`. No CSS-in-JS.

**Timer logic**: `Level1.tsx` uses a `useEffect` countdown (`setTimeout` at 1s intervals). On timeout, it decrements lives or calls `onGoHome()`. The `formatTime` helper is hardcoded for single-digit seconds only (`00:0${seconds}`) — fix if timer ever exceeds 9 seconds.

**Level component interface**:
```ts
interface LevelProps {
  lives: number
  setLives: (lives: number) => void
  onGoHome: () => void
}
```

## Design Assets

Figma mockups for all planned screens are in `/figma/`:
- `home.png` — Home screen
- `level 1.png` through `level 5.png` — Levels 1–5

## Game Mechanics

- 3 lives total, shared across all levels
- 5-second countdown per level
- Wrong button click or timeout → lose 1 life, restart level
- 0 lives → `onGoHome()` (return to home, reset lives to 3)
- Correct "Press me" (case-insensitive: "Press me" or "press me") → advance to next level
