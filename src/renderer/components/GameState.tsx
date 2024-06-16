export const GameState = (): JSX.Element => {
  return (
    <div className="game-state">
      <div className="player1">
        <div className="playerSymbol">X</div>
      </div>
      <div className="player2">
        <div className="playerSymbol">O</div>
      </div>
    </div>
  );
};
