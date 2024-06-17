import { Square } from "./Square";

import "./Board.css";

interface Props {
  squares: (string | null)[];
  onSquareClick: (idx: number) => void;
}

export const Board = ({ squares, onSquareClick }: Props): React.ReactNode => {
  const renderSquare = (idx: number): React.ReactNode => (
    <Square
      value={squares[idx]}
      onClick={() => {
        if (!squares[idx]) {
          onSquareClick(idx);
        }
      }}
    />
  );

  return (
    <>
      <div className="board">
        <div className="board-row">
          {renderSquare(0)}
          {renderSquare(1)}
          {renderSquare(2)}
        </div>
        <div className="board-row">
          {renderSquare(3)}
          {renderSquare(4)}
          {renderSquare(5)}
        </div>
        <div className="board-row">
          {renderSquare(6)}
          {renderSquare(7)}
          {renderSquare(8)}
        </div>
      </div>
    </>
  );
};
