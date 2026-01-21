import React from 'react';
import { Card } from '@mui/material';
import { HomeCard } from '../styles/styles';
import { useNavigate } from 'react-router-dom';
import { routeSetting } from '../utils/routeSetting';
export const Travel = () => {
    const navigate = useNavigate();
    return (
        <HomeCard onClick={routeSetting('travel', navigate)}>
            <h1>
            Travel
            </h1>
        </HomeCard>
    )
}