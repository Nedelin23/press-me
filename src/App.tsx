import { useState } from 'react'
import './App.css'
import HomeScreen from './components/HomeScreen'
import Level1 from './components/Level1'

type GameState = 'home' | 'level1'

function App() {
  const [gameState, setGameState] = useState<GameState>('home')
  const [lives, setLives] = useState(3)

  const startGame = () => {
    setGameState('level1')
  }

  const goHome = () => {
    setGameState('home')
    setLives(3)
  }

  return (
    <div className="app">
      {gameState === 'home' && <HomeScreen onStartGame={startGame} />}
      {gameState === 'level1' && <Level1 lives={lives} setLives={setLives} onGoHome={goHome} />}
    </div>
  )
}

export default App
