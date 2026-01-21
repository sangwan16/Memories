import {Box,Card} from '@mui/material';
import {styled} from '@mui/material/styles'

export const HomeContainer = styled('Box')(
    {
        
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent:'center',
    }
)

export const HomeCard = styled('Button')(
    {
        width: '30%',
        margin: '2rem',
        padding: '2rem',
        backgroundColor: 'aqua',
        transition: 'all 0.3s ease-in-out',
        '&:hover': {
            backgroundColor: '#00d4d4',
            transform: 'scale(1.05)',
            boxShadow: '0 8px 16px rgba(0, 212, 212, 0.3)',
        }
    }
)