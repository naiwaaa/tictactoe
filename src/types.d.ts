interface SavedGame {
  id: number;
  player1: string;
  player2: string;
  moves: string;
  timestamp: string;
}

interface LeaderRecord {
  id: number;
  player: string;
  nWins: number;
  nDraws: number;
  nLosses: number;
}

type Leaderboard = LeaderRecord[];
