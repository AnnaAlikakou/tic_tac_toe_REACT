import './GameOver.css';

export default function GameOver({ winner, draw, onPlayAgain }) {
    return (
        <div id="popUp">
            <h2>Game Over</h2>
            {winner && <p>{winner} won</p>}
            {draw && <p>It's a Draw</p>}
            <p>
                <button onClick={onPlayAgain}>Play Again!</button>
            </p>
        </div>
    )
}