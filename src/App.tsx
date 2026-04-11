import { useState, useCallback } from 'react'
import './App.css'
import HomeScreen from './components/HomeScreen'
import Level1 from './components/Level1'
import Level2 from './components/Level2'
import Level3 from './components/Level3'
import Level4 from './components/Level4'
import Level5 from './components/Level5'
import Level6 from './components/Level6'
import GameOver from './components/GameOver'

type GameState = 'home' | 'level1' | 'level2' | 'level3' | 'level4' | 'level5' | 'level6' | 'gameover'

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

  const goToGameOver = useCallback(() => {
    setGameState('gameover')
    setLives(0)
  }, [])

  const goToLevel2 = () => {
    setGameState('level2')
    setLives((current) => Math.max(1, current))
  }

  const goToLevel3 = () => {
    setGameState('level3')
    setLives((current) => Math.max(1, current))
  }

  const goToLevel4 = () => {
    setGameState('level4')
    setLives((current) => Math.max(1, current))
  }

  const goToLevel5 = () => {
    setGameState('level5')
    setLives((current) => Math.max(1, current))
  }

  const goToLevel6 = () => {
    setGameState('level6')
    setLives((current) => Math.max(1, current))
  }

  return (
    <div className="app">
      {gameState === 'home' && <HomeScreen onStartGame={startGame} />}
      {gameState === 'level1' && (
        <Level1
          lives={lives}
          onGameOver={goToGameOver}
          onLevelComplete={goToLevel2}
        />
      )}
      {gameState === 'level2' && (
        <Level2
          lives={lives}
          setLives={setLives}
          onGameOver={goToGameOver}
          onLevelComplete={goToLevel3}
        />
      )}
      {gameState === 'level3' && (
        <Level3
          lives={lives}
          setLives={setLives}
          onGameOver={goToGameOver}
          onLevelComplete={goToLevel4}
        />
      )}
      {gameState === 'level4' && (
        <Level4
          lives={lives}
          setLives={setLives}
          onGameOver={goToGameOver}
          onLevelComplete={goToLevel5}
        />
      )}
      {gameState === 'level5' && (
        <Level5
          lives={lives}
          setLives={setLives}
          onGameOver={goToGameOver}
          onLevelComplete={goToLevel6}
        />
      )}
      {gameState === 'level6' && (
        <Level6
          lives={lives}
          setLives={setLives}
          onGameOver={goToGameOver}
          onLevelComplete={goHome}
        />
      )}
      {gameState === 'gameover' && <GameOver onRetry={startGame} onHome={goHome} /> }
    </div>
  )
}

export default App
