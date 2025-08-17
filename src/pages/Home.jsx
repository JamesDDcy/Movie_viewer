import MovieCard from "../components/movieCard"
import { useState, useEffect } from "react";
import { SearchMovies, getPopularMovies } from "../services/api";
import { useLocation } from "react-router-dom"
import "../css/Home.css"

function Home() {
    // [name of state, function to change state] = default val of state
    // each time we update the state the return will re-render itself (each time u type)
    // if it is not defined like this (if it is def in a normal var only) - so this allows us to have a state that persists if the page hasn't been refreshed
    const [searchQuery, setSearchQuery] = useState("");

    // note if we do const movies = getPopularMovies(); only, this function will be called every single time there are changes within the component like when a user includes a text
    // this is not ideal as we don't want to fetch movies every single time
    // useEffect allows u to add side effects to ur function and define when they should run
    // we want this to only fetch the first time the component is rendered
    // we store our movies in state so that it persists
    // we are storing it in state so that any time we update the movies list it will automatically re-render the component for us
    const [movies, setMovies] = useState([]);

    // we set information when loading and when an error occurs
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    // useLocation gives the current URL/location of the app
    // it also works even if you were already on that page. React Router updates the location object every time you navigate, even to the same route.
    const location = useLocation();


    // define a function within use effect when the input array changes (the dependency array)
    // we r gonna check the dependency array every single re-render and if it is changed since the last time we rendered we run the use effect, 
    // if it is an empty array it means we will only run it one time, initially when the component is rendered
    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies)
            } catch (err) {
                console.log(err)
                setError("Failed to load movies ...")
            } finally {
                setLoading(false);
            }

        }

        loadPopularMovies();
    }, [location])

    const handleSearch = async (e) => {
        // submit button by default will refresh the page
        // this will prevent the page from refreshing upon submit
        e.preventDefault();

        // trim removes all the leading and trailing spaces from the string
        if (!searchQuery.trim()) return

        // this won't allow us to search if we are already searching for another else
        if (loading) return
        setLoading(true);

        try {
            const searchResults = await SearchMovies(searchQuery);
            setMovies(searchResults);
            // if we have an error before, we clear it this time
            setError(null)
        } catch (err) {
            console.log(err);
            setError("Failed to search movies...");
        } finally {
            setLoading(false);
        }

        setSearchQuery("")
    }

    return (
        <div className="home">

            <form onSubmit={handleSearch} className="search-form">
                {/* everytime we make changes in the input box the setSearchQuery is called and the state is updated and the state automatically updates the page*/}
                <input type="text" placeholder="Search for movies ..." className="search-input" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                <button type="submit" className="search-button">Search</button>
            </form>

            {error && <div className="error-message">{error}</div>}

            {loading ? <div className="loading">Loading...</div> :
                <div className="movies-grid">
                    {movies.map(movie => (<MovieCard movie={movie} key={movie.id}></MovieCard>))}
                </div>
            }

        </div>
    );
};

export default Home