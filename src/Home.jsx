import styled from "styled-components"
import { Button } from "./styled/Button";
const Home = ({toggle}) => {
    return (
        <Container>
            <div>  <img src="/dices.png" alt="" />
            </div>
            <div className="content">
                <h1>Dice Game</h1>
                <Button  onClick={toggle}>Play Now</Button>
            </div>
        </Container>
    )
}

export default Home;


const Container = styled.div`
max-width: 1180px;
height: 100vh;
margin: 0 auto;
align-items: center;
display: flex;

.content {
    h1{
        font-size: 90px;
    }
}
`;