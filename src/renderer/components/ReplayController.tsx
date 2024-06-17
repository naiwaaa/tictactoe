import "./ReplayController.css";

interface Props {
  onPreviousMove: () => void;
  onNextMove: () => void;
}

export const ReplayController = ({
  onPreviousMove,
  onNextMove,
}: Props): React.ReactNode => {
  return (
    <div className="controller">
      <button
        className="controller-btn"
        onClick={onPreviousMove}>
        {"<"}
      </button>
      <button
        className="controller-btn"
        onClick={onNextMove}>
        {">"}
      </button>
    </div>
  );
};
