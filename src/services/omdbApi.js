import axios from 'axios';

const API_KEY = '168a6e4d';
const BASE_URL = `https://www.omdbapi.com/?apikey=${API_KEY}`;

const omdbApi = axios.create({
    baseURL: BASE_URL,
});

export const searchMovies = async (query) => {
    try {
        const response = await omdbApi.get('', {
            params: { s: query, type: 'movie' }
        });
        return response.data;
    } catch (error) {
        console.error("Error searching movies:", error);
        throw error;
    }
};

export const getMovieDetails = async (imdbID) => {
    try {
        const response = await omdbApi.get('', {
            params: { i: imdbID, plot: 'full' }
        });
        return response.data;
    } catch (error) {
        console.error("Error fetching movie details:", error);
        throw error;
    }
};

export default omdbApi;
