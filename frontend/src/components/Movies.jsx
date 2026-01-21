import React from 'react';
import { Card } from '@mui/material';
import { HomeCard } from '../styles/styles';
import { useNavigate } from 'react-router-dom';
import { routeSetting } from '../utils/routeSetting';
export const Movies = () => {
    const navigate = useNavigate();
    return (
        <HomeCard onClick={routeSetting('movies', navigate)}>
            <h1>
            Movies
            </h1>
        </HomeCard>
    )
}