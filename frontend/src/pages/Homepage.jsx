import { Legends } from '../components/Legends';
import { Poetry } from '../components/Poetry';
import { Travel } from '../components/Travel';
import { Movies } from '../components/Movies';
import { HomeContainer } from '../styles/styles';
import { HomeCard } from '../styles/styles';
export const Homepage = () => {
    return (
        <>
        <HomeContainer>
            <Poetry />
            <Travel/>
            <Movies/>
            <Legends/>
        </HomeContainer>
        </>
        
            
        

    )
}