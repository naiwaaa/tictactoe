import { useEffect } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";

import { GameScreen } from "./screens/GameScreen";
import { LeaderboardScreen } from "./screens/LeaderboardScreen";
import { ReplayScreen } from "./screens/ReplayScreen";

export const App = (): React.ReactNode => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    window.electronApi.onCreateNewGame(() => {
      if (location.pathname === "/") {
        navigate(0);
      } else {
        navigate("/");
      }
    });

    window.electronApi.onRestartGame(() => {
      if (location.pathname === "/") {
        navigate(0);
      } else {
        navigate("/");
      }
    });

    window.electronApi.onOpenLeaderboard(() => {
      navigate("/leaderboard");
    });

    window.electronApi.onReplaySavedGames(() => {
      navigate("/replay");
    });
  }, []);

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={<GameScreen />}
        />
        <Route
          path="/leaderboard"
          element={<LeaderboardScreen />}
        />
        <Route
          path="/replay"
          element={<ReplayScreen />}
        />
      </Routes>
    </>
  );
};
