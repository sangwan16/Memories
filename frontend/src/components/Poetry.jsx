import { HomeCard } from '../styles/styles';
import { useNavigate } from 'react-router-dom';
import { routeSetting } from '../utils/routeSetting';
export const Poetry = () => {
    const navigate = useNavigate();
    return (
        <HomeCard onClick={routeSetting('poetry', navigate)}>
            <h1>
            Poetry
            </h1>
        </HomeCard>
    )
}