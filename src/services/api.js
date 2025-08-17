const API_KEY = import.meta.env.VITE_API_KEY;
const BASE_URL = import.meta.env.VITE_BASE_URL;

export const getPopularMovies = async () => {
    // specify base url and specify popular movies
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    // inside data we will have results which will contain the movies and their data
    const data = await response.json();
    return data.results
};

export const SearchMovies = async (query) => {
    // encodeURIComponent removes anything that we can't pass in the URL
    // NOTE: this does not change the URL of the app, it just changes the URL for the fetch method
    const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
    // this returns all the movies that match that title
    const data = await response.json();
    return data.results
};

// IMPORTANT NOTE: Check API documentation for specific properties of the object being fetched
// example: movies.release_date, etc. 