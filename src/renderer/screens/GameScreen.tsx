import React, { useState } from "react";

import { GameResult } from "../../types";
import { Game } from "../components/Game";
import { PlayersNameForm } from "../components/PlayersNameForm";

export const GameScreen = (): React.ReactNode => {
  const [player1, setPlayer1] = useState<string | null>(null);
  const [player2, setPlayer2] = useState<string | null>(null);
  const [askedPlayersName, setAskedPlayersName] = useState(false);

  const handleOnSubmitPlayersName = (p1: string | null, p2: string | null): void => {
    if (p1) setPlayer1(p1);

    if (p2) setPlayer2(p2);

    setAskedPlayersName(true);
  };

  const handleOnGameFinish = (
    xIsFirst: boolean,
    result: GameResult,
    moves: number[]
  ): void => {
    console.log("handleOnGameFinish");
    if (player1 && player2) {
      window.dbApi.saveGame({
        player1,
        player2,
        xIsFirst,
        result,
        moves: moves,
        timestamp: new Date().getTime(),
      });
    }

    if (player1) {
      window.dbApi.updateLeaderboard(
        player1,
        result === GameResult.Draw ? "draw" : result === GameResult.XWin ? "win" : "loss"
      );
    }

    if (player2) {
      window.dbApi.updateLeaderboard(
        player2,
        result === GameResult.Draw ? "draw" : result === GameResult.OWin ? "win" : "loss"
      );
    }
  };

  return (
    <>
      {askedPlayersName ? (
        <Game
          player1={player1}
          player2={player2}
          onGameFinish={handleOnGameFinish}
        />
      ) : (
        <PlayersNameForm onSubmit={handleOnSubmitPlayersName} />
      )}
    </>
  );
};
