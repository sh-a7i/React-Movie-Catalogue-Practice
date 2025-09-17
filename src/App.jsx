import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './css/App.css'
import Home from './pages/Home'
import {Routes, Route} from 'react-router-dom'
import Favorites from './pages/Favorites'
import NavBar from './components/NavBar'
import { MovieProvider } from './contexts/MovieContext'

function App() {
  const movieNumber = 1;
  return (
    <MovieProvider>
      <NavBar/>
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites/>} />
        </Routes>
      </main>
    </MovieProvider>
    
  )
}



export default App

// {movieNumber === 1? ( //like a if statement
//    <MovieCard movie={{title:"Batman",release_date:"2024"}}/> 
//  ):( //like an else statement
//    <MovieCard movie={{title:"Ironman",release_date:"2022"}}/>
//  )}
      