// state manager for our favorited movies
// context is one of the ways to share the state between pages
import { createContext, useState, useContext, useEffect } from "react";

const MovieContext = createContext()

export const useMovieContext = () => useContext(MovieContext)

// this provides state to any of the components that are warpped around it
// so we wrap our entire app with this so that the entire app would have access to some state we define
// children is a reserved prop when you write a comnponent and children is anything that's inside of the component that you rendered
export const MovieProvider = ({ children }) => {

    const [favorites, setFavorites] = useState([])

    // local storage allows us to directly store values directly within our browser and we can just store strings
    // we first look inside our local storage if we already have favorite movies
    useEffect(() => {
        const storedFavs = localStorage.getItem("favorites");
        // if there is an existing favorites list we store it as a JSON string
        // and we get it as an array again via JSON.parse
        if (storedFavs) setFavorites(JSON.parse(storedFavs))

    }, [])

    // everytime the favorites state changes we update our local storage
    // stringify converts it into a string
    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites))
    }, [favorites])

    const addToFavorites = (movie) => {
        // we get the previous value of favorites and update it
        setFavorites(prev => [...prev, movie])
    }

    const removeFromFavorites = (movieId) => {
        setFavorites(prev => prev.filter(movie => movie.id !== movieId))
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

    // now anything that you wrap around this can access the value
    return <MovieContext.Provider value={value}>
        {children}
    </MovieContext.Provider>
}