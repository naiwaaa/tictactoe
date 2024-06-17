import { useEffect, useState } from "react";

import { Leaderboard } from "../../types";

import "./LeaderboardScreen.css";

export const LeaderboardScreen = (): React.ReactNode => {
  const [leaderboard, setLeaderboard] = useState<Leaderboard>([]);

  console.log(leaderboard);

  useEffect(() => {
    void window.dbApi.fetchLeaderboard().then((result) => {
      setLeaderboard(result);
    });
  }, []);

  return (
    <>
      <h1>Leaderboard</h1>
      <div className="leaderboard">
        <div className="leaderboard-row leaderboard-header">
          <div className="leaderboard-row-player">Player</div>
          <div className="leaderboard-row-winrate">WinRate</div>
          <div className="leaderboard-row-wins">Wins</div>
          <div className="leaderboard-row-draws">Draws</div>
          <div className="leaderboard-row-losses">Losses</div>
        </div>

        {leaderboard.map((record, idx) => (
          <div
            className="leaderboard-row"
            key={idx}>
            <div className="leaderboard-row-player">{record.player}</div>
            <div className="leaderboard-row-winrate">{record.winRate.toFixed(1)}%</div>
            <div className="leaderboard-row-wins">{record.nWins}</div>
            <div className="leaderboard-row-draws">{record.nDraws}</div>
            <div className="leaderboard-row-losses">{record.nLosses}</div>
          </div>
        ))}
      </div>
    </>
  );
};
