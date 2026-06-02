import { Card } from "./components/Card"
import { GameHeader } from "./components/GameHeader"
import { WinMessege } from "./components/WinMessege"
import { useGameLogic } from "../hooks/useGameLogic"

const cardValue = [
  "🍜", "🦊", "🍥", "🌀", "🧌", "🪙", "🍄‍🟫", "🐦‍🔥",
  "🍜", "🦊", "🍥", "🌀", "🧌", "🪙", "🍄‍🟫", "🐦‍🔥",
]

function App() {
  const {
    cards,
    score,
    moves,
    handleCardClick,
    initializeGame,
    isGameComplete,
  } = useGameLogic(cardValue)

  return (
    <div className="app">
      <GameHeader score={score} moves={moves} onReset={initializeGame} />
      {isGameComplete && <WinMessege moves={moves} />}
      <div className="cards-grid">
        {cards.map((card) => (
          <Card
            key={card.id} 
            card={card}
            onClick={handleCardClick}
          />
        ))}
      </div>
    </div>
  )
}

export default App