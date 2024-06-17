import "./Square.css";

interface Props {
  value: string | null;
  onClick: () => void;
}

export const Square = ({ value, onClick }: Props): JSX.Element => {
  const classes = ["square", value ? `square__${value}` : "square__hover"];

  return (
    <button
      className={classes.join(" ")}
      onClick={onClick}>
      {value}
    </button>
  );
};
