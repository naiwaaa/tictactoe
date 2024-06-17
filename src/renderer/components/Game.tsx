import { useState } from "react";
import { GameResult } from "../../types";
import { Board } from "./Board";
import "./Game.css";

interface Props {
  player1: string | null;
  player2: string | null;
  onGameFinish: (xIsFirst: boolean, result: GameResult, moves: number[]) => void;
}

const calculateWinner = (squares: (string | null)[]): GameResult | null => {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const line of lines) {
    const [a, b, c] = line;

    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a] === "X" ? GameResult.XWin : GameResult.OWin;
    }
  }

  for (const square of squares) {
    if (!square) {
      return null;
    }
  }

  return GameResult.Draw;
};

export const Game = ({ player1, player2, onGameFinish }: Props): JSX.Element => {
  const [squares, setSquares] = useState(Array<string | null>(9).fill(null));
  const [moves, setMoves] = useState<number[]>([]);
  const [xIsFirst, setXIsFirst] = useState(true);
  const [resultMessage, setResultMessage] = useState("");
  const [xIsNext, setXIsNext] = useState(xIsFirst);

  const startNewGame = (): void => {
    setResultMessage("");
    setSquares(Array<string | null>(9).fill(null));
    setMoves([]);
    setXIsFirst(!xIsFirst);
    setXIsNext(!xIsFirst);
  };

  const handleSquareClick = (idx: number): void => {
    const newSquares = squares.slice();
    newSquares[idx] = xIsNext ? "X" : "O";
    const result = calculateWinner(newSquares);

    setSquares(newSquares);
    setMoves((oldMoves) => {
      const newMoves = oldMoves.slice();
      newMoves.push(idx);
      return newMoves;
    });

    if (!result) {
      setXIsNext(!xIsNext);
      return;
    }

    switch (result) {
      case GameResult.XWin:
        console.log("x win");
        setResultMessage(`${player1 ?? "Player 1"} won!`);
        break;
      case GameResult.OWin:
        console.log("o win");
        setResultMessage(`${player2 ?? "Player 2"} won!`);
        break;
      case GameResult.Draw:
        console.log("draw");
        setResultMessage("Draw!");
        break;
    }

    onGameFinish(xIsFirst, result, moves);
  };

  return (
    <div className="game">
      <div
        className={`game-result ${resultMessage.length > 0 ? "" : "game-result__hidden"}`}>
        {resultMessage}
        <button onClick={startNewGame}>Start new round!</button>
      </div>

      <div className="game-state">
        <div
          className={`game-state-player ${xIsNext ? "game-state-player__active" : ""}`}>
          <div className="game-state-player-symbol">X</div>
          <div className="game-state-player-name">{player1 ?? "Player 1"}</div>
        </div>
        <div
          className={`game-state-player ${!xIsNext ? "game-state-player__active" : ""}`}>
          <div className="game-state-player-symbol">O</div>
          <div className="game-state-player-name">{player2 ?? "Player 2"}</div>
        </div>
      </div>

      <Board
        squares={squares}
        onSquareClick={handleSquareClick}
      />
    </div>
  );
};
