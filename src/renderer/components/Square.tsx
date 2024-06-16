interface Props {
  value: string | undefined;
  onSquareClick: () => void;
}

export const Square = ({ value, onSquareClick }: Props): JSX.Element => {
  const classes = ["square", value ? `square__${value}` : "square__hover"];

  return (
    <button
      className={classes.join(" ")}
      onClick={onSquareClick}>
      {value}
    </button>
  );
};
