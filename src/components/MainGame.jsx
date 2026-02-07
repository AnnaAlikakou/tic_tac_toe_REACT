import React from "react";

const startGame = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

export default function MainGame({ onClickBox, turns }) {
  const box = startGame.map((row, rowIndex) =>
    row.map((cell, colIndex) => {
      const lastTurn = turns.find(
        (turn) => turn.square.row === rowIndex && turn.square.col === colIndex
      );
      return lastTurn ? lastTurn.player : null;
    })
  );

  return (
    <ol id="main-game">
      {box.map((row, rowIndex) => (
        <li key={rowIndex}>
          <ol>
            {row.map((playerSymbol, colIndex) => (
              <li key={colIndex}>
                <button onClick={() => onClickBox(rowIndex, colIndex)} disabled={playerSymbol !== null}>
                  {playerSymbol}
                </button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}
