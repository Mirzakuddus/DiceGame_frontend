import styled from "styled-components"
const NumberSelector = ({error,setError,selectedNumber,setSelectedNumber}) => {


    const numbers = [1, 2, 3, 4, 5, 6];

    const handleNumberClick = (number) => {
        setSelectedNumber(number);
        setError(""); // Clear error when a number is selected
    }
  return (
    <NumbreSelectorContainer>
        <p className="error">{error}</p>
    <div className="flex">
        {/* <Box>1</Box>
        <Box>2</Box>
        <Box>3</Box>
        <Box>4</Box>
        <Box>5</Box>
        <Box>6</Box> */}
        {numbers.map((number) => (
            <Box 
            isSelected={number ==selectedNumber}
            key={number} 
            onClick={()=>{handleNumberClick(number)}}>{number}</Box>
        ))}
    </div>
    <p>Select Number</p>
    </NumbreSelectorContainer>
  )
}

export default NumberSelector;

const NumbreSelectorContainer = styled.div`

display: flex;
flex-direction: column;
align-items: end;
.flex{
    display: flex;
    gap: 20px;
    cursor: pointer;

}
p{
    font-size: 24px;
    font-weight: 600;
}
.error{
    color: red;
}


`

const Box=styled.div`
    height: 67px;
    width: 67px;
    border: 1px solid black;
    display: grid;
    place-items: center;
    font-size: 24px;
    font-weight: 600;
    background-color: ${(props)=> props.isSelected ? "green" : "white"};
`;