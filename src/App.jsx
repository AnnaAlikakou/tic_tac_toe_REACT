import { useState } from 'react'
import './App.css'
import PlayerInner from './components/PlayerInner';
import MainGame from './components/MainGame';
import Log from './components/Log';
import GameOver from './components/GameOver';
import COMBINATIONS from './combinations';

function App() {
  const [players, setPlayers] = useState({
    X: 'Player 1',
    O: 'Player 2'
  });
  const [logs, setLogs] = useState([]);
  const [initialPlayer, setInitialPlayer] = useState('X');
  
  const gameBoard = [
    [null, null, null],
    [null, null, null],
    [null, null, null],
  ];
  
  for (const turn of logs) {
    const { square, player } = turn;
    gameBoard[square.row][square.col] = player;
  }
  
  let winner;
  
  for (const combination of COMBINATIONS) {
    const firstSquareSymbol = gameBoard[combination[0].row][combination[0].col];
    const secondSquareSymbol = gameBoard[combination[1].row][combination[1].col]; // Fixed: was [0]
    const thirdSquareSymbol = gameBoard[combination[2].row][combination[2].col];  // Fixed: was [0]
  
    if (firstSquareSymbol && 
      firstSquareSymbol === secondSquareSymbol && 
      firstSquareSymbol === thirdSquareSymbol) {
        winner = players[firstSquareSymbol];
      }
  }

  const draw = logs.length === 9 && !winner;
  
  function clickBox(rowIndex, colIndex) {
    const player = initialPlayer; 
    setLogs(prevLogs => [
      { square: { row: rowIndex, col: colIndex }, player },
      ...prevLogs,
    ]);
    setInitialPlayer(player === 'X' ? 'O' : 'X');
  }

  function playAgain() {
    setLogs([]);
  }
  
  function playerNameChange(symbol, newName) {
    setPlayers(prevPlayers => {
      return {
        ...prevPlayers,
        [symbol]: newName
      }
    });
  }

  return (
    <>
      <main>
        <div id="container">
          <ol id="players" className='active'>
            <PlayerInner name="Player 1" symbol="X" isActive={initialPlayer === 'X'} onChangeName={playerNameChange} />
            <PlayerInner name="Player 2" symbol="O" isActive={initialPlayer === 'O'} onChangeName={playerNameChange} />
          </ol>
          {(winner || draw) && <GameOver winner={winner} draw={draw} onPlayAgain={playAgain} />}
          <MainGame onClickBox={clickBox} turns={logs} />
        </div>
        <Log turns={logs} />
      </main>
    </>
  )
}

export default App