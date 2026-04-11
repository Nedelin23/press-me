interface GameOverProps {
  onRetry: () => void
  onHome: () => void
}

function GameOver({ onRetry, onHome }: GameOverProps) {
  return (
    <div className="game-over-screen">
      <div className="game-over-content">
        <h1>Game Over</h1>
        <p>You lost dummy</p>
        <div className="game-over-buttons">
          <button className="game-over-btn" onClick={onRetry}>Try Again</button>
          <button className="game-over-btn" onClick={onHome}>Home</button>
        </div>
      </div>
    </div>
  )
}

export default GameOver
