export const Card = ({ card, onClick }) => {
  const label = card.isFlipped || card.isMatched ? `Tile ${card.value}` : "Hidden tile"
  return (
    <button
      type="button"
      className={`card ${card.isFlipped ? "flipped" : ""} ${
        card.isMatched ? "matched" : ""
      }`}
      onClick={() => onClick(card)}
      aria-label={card.isMatched ? `${label}, matched` : label}
    >
      <span className="card-inner">
        <span className="card-face card-back" aria-hidden="true" />
        <span className="card-face card-front" aria-hidden="true">
          {card.value}
        </span>
      </span>
    </button>
  )
}
