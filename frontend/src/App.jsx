import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import { Homepage } from './pages/Homepage'
import { PoetryContainer } from './pages/PoetryContainer';
import { TravelContainer } from './pages/TravelContainer';
import { LegendsContainer } from './pages/LegendsContainer';
import { MoviesContainer } from './pages/MoviesContainer';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path = "/poetry" element = {<PoetryContainer/>}/>
        <Route path = "/travel" element = {<TravelContainer/>}/>
        <Route path = "/movies" element = {<MoviesContainer/>}/>
        <Route path = "/legends" element = {<LegendsContainer/>}/>
      </Routes>
    </Router>
  )
}
 
export default App
