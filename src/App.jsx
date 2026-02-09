import { useState } from 'react'
import './App.css'
import GameBoard from './componets/GameBoard'
import Player from './componets/Player'
import Log from './componets/Log';
import { WINNING_COMBINATIONS } from './componets/winning-combinations.jsx';
import GameOver from './componets/GameOver';

function deriveActivePlayer(gameTurns) {
  let currentPlayer = 'X';
  if (gameTurns.length > 0 && gameTurns[0].player === 'X') {
    currentPlayer = 'O';
  }

  return currentPlayer;
};
const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];



function App() {
  //  const [activePlayer, setActivePlayer] = useState('X');
  const [players, setPlayers] = useState({
    X:'Player 1',
    O :'Player 2',
  })
  const [gameTurn, setGameTurn] = useState([]);

  const activePlayer = deriveActivePlayer(gameTurn);
  let gameBoard = [...initialGameBoard.map(arry => [...arry])];
  for (const turn of gameTurn) {
    const { square, player } = turn;
    const { row, col } = square;

    gameBoard[row][col] = player;
  }
  let winner = null;
  for (const combibation of WINNING_COMBINATIONS) {
    const firstSquaresymbol = gameBoard[combibation[0].row][combibation[0].column];
    const secondSquaresymbol = gameBoard[combibation[1].row][combibation[1].column];
    const thardSquaresymbol = gameBoard[combibation[2].row][combibation[2].column]; // Fixed

    if (firstSquaresymbol && firstSquaresymbol === secondSquaresymbol && secondSquaresymbol === thardSquaresymbol) {
      winner = players[firstSquaresymbol];
    }
  }

  const hasDraw = gameTurn.length === 9 && !winner;

  function handleSelectSquare(rowIndex, colIndex) {
    // setActivePlayer((CurActivePlayer)=> CurActivePlayer === 'X' ? 'O' : 'X');
    setGameTurn((prevTurns) => {
      const currentPlayer = deriveActivePlayer(prevTurns);
      const updatedTurns = [
        { square: { row: rowIndex, col: colIndex }, player: currentPlayer },
        ...prevTurns,
      ];
      return updatedTurns;
    })
  };
  function handleRestart() {
    setGameTurn([]);
  };

  function handlePlayerNameChange(symbol,newName){
    setPlayers(prevPlayers => {
      return {
        ...prevPlayers,
        [symbol]:newName
      };
    });
  }
  return (
    <>
      <main>
        <div id="game-container">
          <ol id='players'>
            <Player name="Player 1" symbol="X" isActive={activePlayer === 'X'} onChangeName={handlePlayerNameChange}/>
<Player name="Player 2" symbol="O" isActive={activePlayer === 'O'} onChangeName={handlePlayerNameChange} />
          </ol>
          {(winner || hasDraw) && <GameOver winner={winner} onReStart={handleRestart} onChangeName={handlePlayerNameChange}/>}
          <GameBoard onSelectSquare={handleSelectSquare} board={gameBoard} />
        </div>
        <Log turns={gameTurn} />
      </main>
    </>
  )
}

export default App
