import Database from "better-sqlite3";

export const db = new Database("./tictactoe.db");

try {
  db.prepare("SELECT * FROM leaderboard").get();
} catch (error) {
  db.exec(
    `
    CREATE TABLE games (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      player1     TEXT NOT NULL,
      player2     TEXT NOT NULL,
      moves       TEXT NOT NULL,
      timestamp   TEXT NOT NULL
    );
    CREATE TABLE leaderboard (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      player      TEXT NOT NULL UNIQUE,
      nWins       TEXT NOT NULL,
      nDraws      INTEGER NOT NULL,
      nLosses     INTEGER NOT NULL
    );`
  );
}

export const fetchLeaderboard = (): Leaderboard => {
  return db.prepare<never[], LeaderRecord>("SELECT * FROM leaderboard").all();
};

export const updateLeaderboard = (
  player: string,
  result: "win" | "draw" | "loss"
): void => {
  const leader = db
    .prepare<string, LeaderRecord>("SELECT * FROM leaderboard WHERE player=?")
    .get(player);

  if (!leader) {
    db.prepare(
      "INSERT INTO leaderboard (player, nWins, nDraws, nLosses) VALUES (@player, @nWins, @nDraws, @nLosses)"
    ).run({
      player,
      nWins: +(result === "win"),
      nDraws: +(result === "draw"),
      nLosses: +(result === "loss"),
    });
  } else {
    db.prepare(
      "UPDATE leaderboard SET nWins=@nWins, nDraws=@nDraws, nLosses=@nLosses WHERE player=@player"
    ).run({
      player,
      nWins: leader.nWins + +(result === "win"),
      nDraws: leader.nDraws + +(result === "draw"),
      nLosses: leader.nLosses + +(result === "loss"),
    });
  }
};

export const fetchSavedGames = (): SavedGame[] => {
  return db.prepare<never[], SavedGame>("SELECT * FROM games").all();
};

export const saveGame = (game: Omit<SavedGame, "id">): void => {
  db.prepare(
    "INSERT INTO games (player1, player2, moves, timestamp) VALUES (@player1, @player2, @moves, @timestamp)"
  ).run(game);
};
