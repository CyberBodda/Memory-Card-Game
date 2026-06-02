

export const WinMessege = ({ moves} ) => {
    return (
        <div className="win-messege">
            <h2>Congratulations</h2>
            <p>You completed the game in {moves} moves!</p>
        </div>
    )
}