import React, { useState } from "react";

const moves = ["Rock", "Paper", "Scissors"];

function getComputerMove() {
  const randomIndex = Math.floor(Math.random() * moves.length);
  return moves[randomIndex];
}

function getResult(userMove, computerMove) {
  if (userMove === computerMove) return "It's a draw!";

  const userWins =
    (userMove === "Rock" && computerMove === "Scissors") ||
    (userMove === "Paper" && computerMove === "Rock") ||
    (userMove === "Scissors" && computerMove === "Paper");

  return userWins ? "You win this round!" : "Computer wins this round!";
}

export default function App() {
  const [userMove, setUserMove] = useState("-");
  const [computerMove, setComputerMove] = useState("-");
  const [result, setResult] = useState("Choose a move to start.");
  const [userScore, setUserScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [rounds, setRounds] = useState(0);

  function playRound(selectedMove) {
    const compMove = getComputerMove();
    const roundResult = getResult(selectedMove, compMove);

    setUserMove(selectedMove);
    setComputerMove(compMove);
    setResult(roundResult);
    setRounds((prev) => prev + 1);

    if (roundResult === "You win this round!") {
      setUserScore((prev) => prev + 1);
    } else if (roundResult === "Computer wins this round!") {
      setComputerScore((prev) => prev + 1);
    }
  }

  function resetGame() {
    setUserMove("-");
    setComputerMove("-");
    setResult("Choose a move to start.");
    setUserScore(0);
    setComputerScore(0);
    setRounds(0);
  }

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
      <h1>Rock Paper Scissors</h1>

      <p>User move: {userMove}</p>
      <p>Computer move: {computerMove}</p>
      <p>Result: {result}</p>
      <p>Rounds played: {rounds}</p>

      <h3>Scores</h3>
      <p>You: {userScore}</p>
      <p>Computer: {computerScore}</p>

      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        <button onClick={() => playRound("Rock")}>Rock</button>
        <button onClick={() => playRound("Paper")}>Paper</button>
        <button onClick={() => playRound("Scissors")}>Scissors</button>
      </div>

      <div style={{ marginTop: "12px" }}>
        <button onClick={resetGame}>Reset Scores</button>
      </div>
    </div>
  );
}
