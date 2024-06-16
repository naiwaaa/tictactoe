import { useEffect } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { GameScreen } from "./screens/GameScreen";

export const App = (): React.ReactNode => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    window.electronApi.onRefreshGame(() => {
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
          element={<div>Leaderboard</div>}
        />
        <Route
          path="/replay"
          element={<div>Replay saved games</div>}
        />
      </Routes>
    </>
  );
};
