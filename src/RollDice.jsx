import styled from "styled-components"
const RollDice = ({currentDice,diceRole}) => {


    
        // Here you can add logic to update the dice image based on the random number
        // For example, you can set the src of an img element to `/dice_${randomNumber}.png`
    


    return (
        <DiceContainer>
            <div className="dice" onClick={diceRole}>

                <img src={`/dice_${currentDice}.png`} alt="dice1" />
            </div>
            <p>Click On Dice to roll</p>
            
        </DiceContainer>
    )
}

export default RollDice;

const DiceContainer = styled.div`

margin-top: 48px;

    display: flex;
    flex-direction: column;
    align-items: center;
.dice{
    cursor: pointer;
}


`;