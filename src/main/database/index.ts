import Database from "better-sqlite3";

import type { Leaderboard, LeaderRecord, SavedGame } from "../../types";

const db = new Database("./tictactoe.db");

try {
  db.prepare("SELECT * FROM leaderboard").get();
} catch (error) {
  db.exec(`
    CREATE TABLE games (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      player1     TEXT NOT NULL,
      player2     TEXT NOT NULL,
      xIsFirst    INTEGER NOT NULL,
      result      INTEGER NOT NULL,
      moves       TEXT NOT NULL,
      timestamp   INTEGER NOT NULL
    );
    CREATE TABLE leaderboard (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      player      TEXT NOT NULL UNIQUE,
      nWins       INTEGER NOT NULL,
      nDraws      INTEGER NOT NULL,
      nLosses     INTEGER NOT NULL
    );`);
}

export const fetchLeaderboard = (): Leaderboard => {
  const stmt = `
    SELECT
      id, player, nWins, nDraws, nLosses,
      100*(nWins + 0.5 * nDraws)/(nWins + nDraws + nLosses) winRate
    FROM leaderboard
    ORDER BY winRate DESC`;

  const result = db.prepare<never[], LeaderRecord>(stmt).all();

  return result;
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
  const result = db
    .prepare<never[], Omit<SavedGame, "moves"> & { moves: string }>(
      "SELECT * FROM games ORDER BY timestamp DESC"
    )
    .all()
    .map((game) => ({
      id: game.id,
      player1: game.player1,
      player2: game.player2,
      xIsFirst: Boolean(game.xIsFirst),
      result: game.result,
      moves: (JSON.parse(game.moves) as string[]).map((move: string) => Number(move)),
      timestamp: game.timestamp,
    }));

  return result;
};

export const saveGame = (game: Omit<SavedGame, "id">): void => {
  const { player1, player2, xIsFirst, result, moves, timestamp } = game;
  db.prepare(
    "INSERT INTO games (player1, player2, xIsFirst, result, moves, timestamp) VALUES (@player1, @player2, @xIsFirst, @result, @moves, @timestamp)"
  ).run({
    player1,
    player2,
    xIsFirst: +xIsFirst,
    result,
    moves: JSON.stringify(moves),
    timestamp,
  });
};
