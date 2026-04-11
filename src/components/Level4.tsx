import { useState, useEffect } from 'react'

interface Level4Props {
  lives: number
  setLives: (lives: number) => void
  onGameOver: () => void
  onLevelComplete: () => void
}

function Level4({ lives, setLives, onGameOver, onLevelComplete }: Level4Props) {
  const [timeLeft, setTimeLeft] = useState(5)

  useEffect(() => {
    // Timer is currently paused for setup. Enable countdown later.
  }, [timeLeft, onGameOver])

  const formatTime = (seconds: number) => `00:0${seconds}`

  const handleCorrectPress = () => {
    onLevelComplete()
  }

  const handleWrongPress = () => {
    if (lives > 1) {
      setLives(lives - 1)
      setTimeLeft(5)
      alert('Wrong button! Life lost, try again.')
    } else {
      onGameOver()
    }
  }

  const renderHearts = () => (
    <div className="hearts">
      {[...Array(3)].map((_, index) => (
        <svg
          key={index}
          width="20"
          height="18"
          viewBox="0 0 20 18"
          fill={index < lives ? '#FF69B4' : 'rgba(255, 255, 255, 0.3)'}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M10 17.5L8.55 16.1C3.4 11.36 0 8.27 0 4.5C0 1.78 2.18 0 4.5 0C5.91 0 7.43 0.82 8.2 2.09H11.8C12.57 0.82 14.09 0 15.5 0C17.82 0 20 1.78 20 4.5C20 8.27 16.6 11.36 11.45 16.1L10 17.5Z" />
        </svg>
      ))}
    </div>
  )

  return (
    <div className="level-screen">
      <div className="level-header">
        <div className="timer">{formatTime(timeLeft)}</div>
        <div className="level-title">Level 4</div>
        {renderHearts()}
      </div>

      <div className="level-content">
        <div className="level4-buttons">
          <button className="level-press-btn level4-wrong" onClick={handleWrongPress}>
            Don’t<br />Press me
          </button>
          <button className="level-press-btn level4-correct" onClick={handleCorrectPress}>
            Press me
          </button>
        </div>

        <p className="level-hint">Color party</p>
      </div>
    </div>
  )
}

export default Level4
