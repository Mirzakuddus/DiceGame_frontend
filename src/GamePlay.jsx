import styled from "styled-components";
import NumberSelector from "./NumberSelector";
import TotalScore from "./TotalScore";
import RollDice from "./RollDice";
import { useState } from "react";
import { Button } from "./styled/Button";

const GamePlay = () => {
  const [error, setError] = useState(""); // for error handling
  const [score, setScore] = useState(0); // for total score

  const generateRandomNumber = (min, max) => {
    return Math.floor(Math.random() * (max - min) + min);
  }

  const diceRole = () => {
    if (!selectedNumber) {
      setError("Please select a number first");

      return;
    }
    setError("");
    const randomNumber = generateRandomNumber(1, 7);
    setCurrentDice((props) => randomNumber);
    console.log("Current Dice: ", currentDice);
    if (selectedNumber === randomNumber) {
      setScore((prevScore) => prevScore + randomNumber);

    } else {
      setScore((prevScore) => prevScore - 2);
    }
    setSelectedNumber(undefined);
  }

  const [currentDice, setCurrentDice] = useState(1);

  const [selectedNumber, setSelectedNumber] = useState();// for selecting number

  const resetScore = () => {
    setScore(0);
    setCurrentDice(1);
    setSelectedNumber(undefined);
    setError("");
  }
  return (
    <Top>
      <div className="top-section">
        <TotalScore
          score={score}
        />
        <NumberSelector
        error={error} 
        setError={setError}
          selectedNumber={selectedNumber}
          setSelectedNumber={setSelectedNumber}
        />
      </div>
      <RollDice
        currentDice={currentDice}
        diceRole={diceRole}
      />
     <div className="btn">

      <Button onClick={resetScore}>Reset Score</Button>
      <Button>Show Rules</Button>
     </div>
    </Top>

  );
}
export default GamePlay;

const Top = styled.div`

.top-section{
  display: flex;
  justify-content: space-between;
  align-items: end;
}

.btn{
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
}
`;