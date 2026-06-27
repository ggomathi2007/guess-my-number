const GameInput = ({
  guess,
  setGuess,
  checkNumber,
}) => {
  return (
    <section className="left">
      <input
        type="number"
        className="guess"
        value={guess}
        onChange={(e) =>
          setGuess(e.target.value)
        }
      />

      <button
        className="btn check"
        onClick={checkNumber}
      >
        Check!
      </button>
    </section>
  );
};

export default GameInput;