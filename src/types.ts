export enum GameResult {
  XWin = 1,
  OWin = 2,
  Draw = 3,
}

export interface SavedGame {
  id: number;
  player1: string;
  player2: string;
  xIsFirst: boolean;
  result: GameResult;
  moves: number[];
  timestamp: number;
}

export interface LeaderRecord {
  id: number;
  player: string;
  nWins: number;
  nDraws: number;
  nLosses: number;
  winRate: number;
}

export type Leaderboard = LeaderRecord[];
