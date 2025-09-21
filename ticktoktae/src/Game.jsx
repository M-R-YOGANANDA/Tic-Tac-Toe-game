import './App.css';
import { useState } from 'react';

const initialBoard = Array(9).fill("");

const winningCombos = [
  [0, 1, 2],  
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],  
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],  
  [2, 4, 6],
];

function Game() {
  const [board, setBoard] = useState(initialBoard);
  const [turn, setTurn] = useState("X");
  const [winner, setWinner] = useState(null);
  const [winningCells, setWinningCells] = useState([]);

  const handleClick = (index) => {
    if (board[index] !== "" || winner) return;

    const newBoard = [...board];
    newBoard[index] = turn;

    setBoard(newBoard);
    checkWinner(newBoard);
    setTurn(turn === "X" ? "O" : "X");
  };

  const checkWinner = (currentBoard) => {
    for (let combo of winningCombos) {
      const [a, b, c] = combo;
      if (
        currentBoard[a] &&
        currentBoard[a] === currentBoard[b] &&
        currentBoard[a] === currentBoard[c]
      ) {
        setWinner(currentBoard[a]);
        setWinningCells(combo);
        return;
      }
    }
  };

  const renderButton = (index) => {
    return (
      <button
        id={`click${index + 1}`}
        onClick={() => handleClick(index)}
        className={`cell ${winningCells.includes(index) ? "winner" : ""}`}
      >
        {board[index]}
      </button>
    );
  };

  return (
    <div className="block">
      <div className="row">
        {renderButton(0)}
        {renderButton(1)}
        {renderButton(2)}
      </div>
      <div className="row">
        {renderButton(3)}
        {renderButton(4)}
        {renderButton(5)}
      </div>
      <div className="row">
        {renderButton(6)}
        {renderButton(7)}
        {renderButton(8)}
      </div>
      {winner && (
        <div className="winner-message">
           Winner: <span className="big">{winner}</span>
        </div>
      )}
    </div>
  );
}

export default Game;
