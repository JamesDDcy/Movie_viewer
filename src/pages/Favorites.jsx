import "../css/Favorites.css"
import { useMovieContext } from "../context/MovieContext"
import MovieCard from "../components/movieCard"

function Favorites() {
    const { favorites } = useMovieContext();
    if (favorites.length > 0) {
        return (
            <div className="favorites">
                <h2>Your Favorites</h2>
                <div className="movies-grid">
                    {favorites.map(movie => (<MovieCard movie={movie} key={movie.id}></MovieCard>))}
                </div>
            </div>
        )
    }
    return (
        <div className="favorite-empty">
            <h2>No favorite movies yet!</h2>
            <p>Start adding movies</p>
        </div>
    )



}

export default Favorites