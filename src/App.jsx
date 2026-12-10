import { Card } from "./components/Card"
import { GameHeader } from "./components/GameHeader"
import { WinMessege } from "./components/WinMessege"
import { useGameLogic } from "../hooks/useGameLogic"

const cardValue = [
  "🍜", "🦊", "🍥", "🌀", "👹", "🎴", "🍙", "🐉",
  "🍜", "🦊", "🍥", "🌀", "👹", "🎴", "🍙", "🐉",
]

function App() {
  const {
    cards,
    score,
    moves,
    best,
    isPeeking,
    totalPairs,
    handleCardClick,
    initializeGame,
    isGameComplete,
  } = useGameLogic(cardValue)

  return (
    <main className="app">
      <GameHeader
        score={score}
        totalPairs={totalPairs}
        moves={moves}
        best={best}
        isPeeking={isPeeking}
        onReset={initializeGame}
      />
      <div className="board">
        {isGameComplete && (
          <WinMessege moves={moves} best={best} onReset={initializeGame} />
        )}
        <div className="cards-grid" role="group" aria-label="Memory tiles">
          {cards.map((card) => (
            <Card key={card.id} card={card} onClick={handleCardClick} />
          ))}
        </div>
      </div>
    </main>
  )
}

export default App
