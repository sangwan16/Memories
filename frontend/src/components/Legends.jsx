import React from 'react';
import { Card } from '@mui/material';
import { HomeCard } from '../styles/styles';
import { useNavigate } from 'react-router-dom';
import { routeSetting } from '../utils/routeSetting';
export const Legends = () => {
    const navigate = useNavigate();
    return (
        <HomeCard onClick={routeSetting('legends', navigate)}>
        <h1>
        Legends
        </h1>
        </HomeCard>
    )
}