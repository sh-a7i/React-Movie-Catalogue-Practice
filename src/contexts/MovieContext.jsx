import { createContext, useState, useContext, useEffect } from "react";

const MovieContext = createContext()

export const useMovieContext = () => useContext(MovieContext)

export const MovieProvider = ({children}) => {
    const [favorites, setFavorites] = useState([]);

    useEffect(() => {
        const storedFavs = localStorage.getItem("favorites")// stores as strings

        if(storedFavs) setFavorites(JSON.parse(storedFavs)) //parse strings back into array | add favorite to the setFavorites function, intially favorites is empty array []
    }, [])

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites))
    },[favorites])

    const addToFavorites = (movie) => {
        setFavorites(prev =>[...prev, movie]) //prev == Previous State Value 
    }

    const removeFromFavorites = (movieId) =>{
        setFavorites(prev => prev.filter(movie => movie.id !== movieId)) //Creating new array without deletedFAV | React state must be updated immutably, you never mutate the old array directly.
    }

    const isFavorite = (movieId) => {
        return favorites.some(movie => movie.id === movieId)
    }

    const value = {
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite
    }
    return (
        // value is a keyword for provider
    <MovieContext.Provider value = {value}> 
        {children}
    </MovieContext.Provider>
    )
} //MovieProvider is a CONTEXT to wrap your elements around

