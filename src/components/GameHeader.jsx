export const GameHeader = ({ score, totalPairs, moves, best, isPeeking, onReset }) => {
  return (
    <header className="game-header">
      <div className="title-block">
        <h1>Memory Tiles</h1>
        <p className="hint" aria-live="polite">
          {isPeeking ? "Memorise the tiles…" : "Find all the matching pairs."}
        </p>
      </div>
      <dl className="stats">
        <div className="stat-item">
          <dt className="stat-label">Pairs</dt>
          <dd className="stat-value">
            {score}/{totalPairs}
          </dd>
        </div>
        <div className="stat-item">
          <dt className="stat-label">Moves</dt>
          <dd className="stat-value">{moves}</dd>
        </div>
        <div className="stat-item">
          <dt className="stat-label">Best</dt>
          <dd className="stat-value">{best ?? "–"}</dd>
        </div>
      </dl>
      <button type="button" className="reset-btn" onClick={onReset}>
        New game
      </button>
    </header>
  )
}
