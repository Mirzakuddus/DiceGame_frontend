import styled from 'styled-components';
export const Button = styled.button`
padding: 10px 18px;
color: #ffffff;
background: #000000;
border-radius: 5px;
min-width: 220px;
border: none;
cursor: pointer;
font-size: 16px;
border: 1px solid transparent;
    transition: 0.3s backgrond ease-in;

&:hover {
    background-color: white;
    border: 1px solid black;
    color: black;
    transition: 0.3s backgrond ease-in;
}
`;