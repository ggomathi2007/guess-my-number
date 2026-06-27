

import { useState } from "react";
import "./App.css";
import Header from "./Header";
import GameInput from "./GameInput";
import ScoreBoard from "./ScoreBoard";
function App() {
  const [randomNumber, setRandomNumber] = useState(
    Math.trunc(Math.random() * 20) + 1
  );
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState(
    "Start guessing..."
  );

  const [score, setScore] = useState(20);
  const [highScore, setHighScore] = useState(0);
  const [number, setNumber] = useState("?");
  const checkNumber = () => {
    const value = Number(guess);
    if (!value) {
      setMessage("No Number!");
    } else if (value === randomNumber) {
      setMessage("Correct Number!");
      setNumber(randomNumber);
      document.body.style.backgroundColor = "#60b347";
      if (score > highScore) {
        setHighScore(score);
      }
    } else if (value > randomNumber) {
      if (score > 1) {
        setMessage("Too High!");
        setScore(score - 1);
      } else {
        setMessage("Game Ends");
        setScore(0);
      }
    } else {
      if (score > 1) {
        setMessage("Too Low!");
        setScore(score - 1);
      } else {
        setMessage("Game Ends");
        setScore(0);
      }
    }
  };
  const resetGame = () => {
    setRandomNumber(
      Math.trunc(Math.random() * 20) + 1
    );
    setGuess("");
    setMessage("Start guessing...");
    setScore(20);
    setNumber("?");
    document.body.style.backgroundColor =
      "#222";
  };
  return (
    <>
      <Header
        number={number}
        resetGame={resetGame}
      />

      <main>
        <GameInput
          guess={guess}
          setGuess={setGuess}
          checkNumber={checkNumber}
        />

        <ScoreBoard
          message={message}
          score={score}
          highScore={highScore}
        />
      </main>
    </>
  );
}
export default App;