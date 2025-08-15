
import './App.css'
import styled from 'styled-components';
import Home from './Home';
import { useState } from 'react';
import GamePlay from './GamePlay';
function App() {

const [isGameStarted, setIsGameStarted] = useState(false);

const startGame = () => {
  setIsGameStarted((prev) => !prev);
};
  return (
    <>
    {
      isGameStarted ? <GamePlay/> : <Home toggle={startGame}/>
    }
    </>
  )
}

export default App
