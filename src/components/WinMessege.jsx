export const WinMessege = ({ moves, best, onReset }) => {
  const isBest = best === moves
  return (
    <div className="win-message" role="status">
      <h2>All pairs found</h2>
      <p>
        {moves} moves{isBest ? ", your best yet." : `. Your best is ${best}.`}
      </p>
      <button type="button" className="reset-btn" onClick={onReset}>
        Play again
      </button>
    </div>
  )
}
