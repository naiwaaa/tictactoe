import { useState } from "react";

import "./PlayersNameForm.css";

interface Props {
  onSubmit: (player1: string | null, player2: string | null) => void;
}

export const PlayersNameForm = ({ onSubmit }: Props): React.ReactNode => {
  const [player1, setPlayer1] = useState("");
  const [player2, setPlayer2] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    onSubmit(player1.length > 0 ? player1 : null, player2.length > 0 ? player2 : null);
  };

  return (
    <>
      <h1>Players&apos; Name</h1>

      <form
        className="form"
        method="post"
        onSubmit={handleSubmit}>
        <div className="form-field">
          <label
            htmlFor="player1-name"
            className="form-field-label">
            Player 1
          </label>
          <input
            className="form-field-input"
            name="player1-name"
            title="Only alphabet characters, digits, and spaces are allowed."
            pattern="[ a-zA-Z0-9]+"
            autoComplete="name"
            onChange={(e) => {
              setPlayer1(e.target.value);
            }}
          />
        </div>

        <div className="form-field">
          <label
            htmlFor="player2-name"
            className="form-field-label">
            Player 2
          </label>
          <input
            className="form-field-input"
            name="player2-name"
            title="Only alphabet characters, digits, and spaces are allowed."
            pattern="[ a-zA-Z0-9]+"
            onChange={(e) => {
              setPlayer2(e.target.value);
            }}
          />
        </div>

        <button
          className="form-submit"
          type="submit">
          Start game!
        </button>
      </form>
    </>
  );
};
