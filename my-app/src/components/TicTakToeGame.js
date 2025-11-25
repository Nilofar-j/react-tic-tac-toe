import React, { useState, useEffect } from 'react';
import "./TicTakToeGame.css";

const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [isGameOver, setIsGameOver] = useState(false);
  const [winner, setWinner] = useState(null);

  const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const checkWinner = (newBoard) => {
    for (let combo of winningCombinations) {
      const [a, b, c] = combo;
      if (newBoard[a] && newBoard[a] === newBoard[b] && newBoard[a] === newBoard[c]) {
        return newBoard[a];
      }
    }
    return newBoard.includes(null) ? null : "Draw";
  };

  const aiMove = (currentBoard) => {
    let bestMove = -1;
    let bestScore = -Infinity;
    for (let i = 0; i < currentBoard.length; i++) {
      if (!currentBoard[i]) {
        let newBoard = [...currentBoard];
        newBoard[i] = "O";
        let score = minimax(newBoard, false);
        if (score > bestScore) {
          bestScore = score;
          bestMove = i;
        }
      }
    }

    if (bestMove !== -1) {
      let newBoard = [...currentBoard];
      newBoard[bestMove] = "O";

      const winnerCheck = checkWinner(newBoard);
      if (winnerCheck) {
        setWinner(winnerCheck);
        setIsGameOver(true);
      } else {
        setIsPlayerTurn(true);
      }

      setBoard(newBoard);
    }
  };

  const minimax = (newBoard, isMaximizing) => {
    const winner = checkWinner(newBoard);
    if (winner === "X") return -1;
    if (winner === "O") return 1;
    if (winner === "Draw") return 0;

    let bestScore = isMaximizing ? -Infinity : Infinity;

    for (let i = 0; i < newBoard.length; i++) {
      if (!newBoard[i]) {
        newBoard[i] = isMaximizing ? "O" : "X";
        let score = minimax(newBoard, !isMaximizing);
        newBoard[i] = null;

        bestScore = isMaximizing
          ? Math.max(score, bestScore)
          : Math.min(score, bestScore);
      }
    }
    return bestScore;
  };

  const handleClick = (index) => {
    if (board[index] || !isPlayerTurn || isGameOver) return;

    let newBoard = [...board];
    newBoard[index] = "X";

    const winnerCheck = checkWinner(newBoard);
    if (winnerCheck) {
      setWinner(winnerCheck);
      setIsGameOver(true);
    } else {
      setIsPlayerTurn(false);
      setTimeout(() => aiMove(newBoard), 500);
    }

    setBoard(newBoard);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsPlayerTurn(true);
    setIsGameOver(false);
    setWinner(null);
  };

  return (
    <div className="game-container">
      <h1 className="title">بازی دوز</h1>
      <div className="board">
        {board.map((cell, index) => (
          <button
            key={index}
            className={`cell ${cell ? "filled" : ""}`}
            onClick={() => handleClick(index)}
            disabled={cell || isGameOver}
          >
            {cell}
          </button>
        ))}
      </div>
      <div className="status">
        {isGameOver
          ? winner === "Draw"
            ? "بازی مساوی شد!"
            : `${winner} برنده شد!`
          : isPlayerTurn
            ? "نوبت شماست"
            : "نوبت هوش مصنوعی..."
        }
      </div>
      <button onClick={resetGame} className="reset-btn">
        شروع مجدد
      </button>
    </div>
  );
};

export default TicTacToe;
