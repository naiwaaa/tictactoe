import { useEffect, useState } from "react";

import { SavedGame } from "../../types";
import { Board } from "../components/Board";
import { ReplayController } from "../components/ReplayController";

import "./ReplayScreen.css";

export const ReplayScreen = (): React.ReactNode => {
  const [savedGames, setSavedGames] = useState<SavedGame[]>([]);

  useEffect(() => {
    void window.dbApi.fetchSavedGames().then((result) => {
      setSavedGames(result);
    });
  }, []);

  const [squares, setSquares] = useState<(string | null)[]>([]);
  const [currentGame, setCurrentGame] = useState<SavedGame>();
  const [currentMove, setCurrentMove] = useState(-1);
  const [xIsNext, setXIsNext] = useState(true);

  const setGame = (gameIdx: number): void => {
    setSquares(Array<string | null>(9).fill(null));
    setCurrentGame(savedGames[gameIdx]);
    setCurrentMove(-1);
    setXIsNext(savedGames[gameIdx].xIsFirst);
  };

  const handleOnNextMove = (): void => {
    const nextMove = currentMove + 1;

    if (currentGame && nextMove < currentGame.moves.length) {
      setCurrentMove(nextMove);
      const newSquares = squares.slice();
      newSquares[currentGame.moves[nextMove]] = xIsNext ? "X" : "O";
      setSquares(newSquares);
      setXIsNext(!xIsNext);
    }
  };

  const handleOnPreviousMove = (): void => {
    const nextMove = currentMove - 1;

    if (currentGame && nextMove >= 0) {
      setCurrentMove(nextMove);
      const newSquares = squares.slice();
      newSquares[currentGame.moves[currentMove]] = null;
      setSquares(newSquares);
      setXIsNext(!xIsNext);
    }
  };

  return (
    <>
      <h1>Replay Saved Games</h1>

      <div className="saved-games">
        <div className="saved-games-nav">
          {savedGames.map((game, idx) => (
            <button
              className={`saved-games-row ${game.id === currentGame?.id ? "saved-games-row__active" : ""}`}
              key={idx}
              onClick={() => {
                setGame(idx);
              }}>
              <div className="saved-games-row-timestamp">
                {new Date(game.timestamp).toLocaleString()}
              </div>
              <div className="saved-games-row-players">
                {game.player1} vs. {game.player2}
              </div>
            </button>
          ))}
        </div>

        <div className="saved-games-state">
          <div className="saved-games-toolbar">
            {currentGame ? (
              <div>
                Move {currentMove + 1}/{currentGame.moves.length}
              </div>
            ) : undefined}
            <ReplayController
              onNextMove={handleOnNextMove}
              onPreviousMove={handleOnPreviousMove}
            />
          </div>
          <Board
            squares={squares}
            // eslint-disable-next-line @typescript-eslint/no-empty-function
            onSquareClick={() => {}}
          />
        </div>
      </div>
    </>
  );
};
