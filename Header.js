const Header = ({ number, resetGame }) => {
  return (
    <header>
      <h1>Guess My Number!</h1>

      <p className="between">(Between 1 and 20)</p>

      <button
        className="btn again"
        onClick={resetGame}
      >
        Again!
      </button>

      <div className="number">{number}</div>
    </header>
  );
};

export default Header;