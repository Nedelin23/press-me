# Press Me Game

## Project Overview
A React-based web game where players must carefully identify and press only the correctly spelled "Press me" buttons while avoiding similar but incorrect variations. The game tests attention to detail and quick decision-making under time pressure.

## Game Concept
The core challenge is deceptively simple: press only buttons that say exactly "Press me" or "press me". However, the difficulty lies in the subtle variations like "presss me", "prees me", "Pres me" that appear alongside the correct option. Players must be precise and quick to succeed.

## Game Mechanics
- **Lives**: Players start with 3 lives (displayed as heart icons)
- **Timer**: Each level has a 5-second countdown
- **Failure Conditions**: 
  - Time runs out → lose 1 life, level restarts
  - Click wrong button → lose 1 life, level restarts
  - All lives lost → return to home screen
- **Success**: Click the correctly spelled "Press me" button to advance

## Technical Stack
- **Frontend**: React 19.1.0 with TypeScript
- **Build Tool**: Vite 6.3.5
- **Styling**: Pure CSS with custom components
- **State Management**: React useState hooks

## Current Implementation Status

### ✅ Completed Features
- **Home Screen**: Purple gradient background with settings/leaderboard icons and main "Press me" button
- **Level 1**: Fully functional with timer, lives system, and correct button interaction
- **Navigation**: State management for screen transitions
- **UI Components**: Modular component structure with HomeScreen and Level1
- **Responsive Design**: Full viewport layouts with modern CSS

### 🚧 In Development
- Multiple levels with increasing difficulty
- Various button text variations ("presss me", "prees me", etc.)
- Settings and leaderboard functionality
- Game over and victory screens

## File Structure
```
src/
├── components/
│   ├── HomeScreen.tsx    # Main menu with game start
│   └── Level1.tsx        # First level implementation
├── App.tsx              # Main app with state management
├── App.css              # All game styling
├── index.css            # Global styles
└── main.tsx             # React entry point
```

## Development Commands
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint

## Design Assets
- Figma designs available in `/figma/` directory
- Home screen design: `figma/home.png`
- Level 1 design: `figma/level 1.png`

## Game Progression Planning
1. **Level 1**: Single correct "Press me" button (current)
2. **Level 2+**: Multiple buttons with subtle spelling variations
3. **Advanced Levels**: More complex layouts, faster timers, more deceptive text
4. **End Game**: Victory screen with score/time tracking

## Key Implementation Details
- **Game State**: Uses TypeScript enum for type-safe state management
- **Timer Logic**: useEffect-based countdown with automatic life deduction
- **Component Props**: Clean interface passing for state management
- **Styling**: CSS-in-JS approach with hover effects and transitions
- **Responsive**: Full viewport layouts (100vh/100vw) for mobile-first design

## Future Enhancements
- [ ] Multiple levels with increasing difficulty
- [ ] Settings menu (sound, difficulty)
- [ ] Leaderboard with high scores
- [ ] Sound effects and animations
- [ ] Mobile touch optimization
- [ ] Level progression persistence
- [ ] Achievement system

## Development Notes
- Game follows React best practices with TypeScript
- Modular component architecture for easy expansion
- Pure CSS styling for performance and maintainability
- Timer and life management fully implemented and tested
- Ready for rapid level expansion and feature addition