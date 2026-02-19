import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import MovieRow from '../components/MovieRow';
import { searchMovies } from '../services/omdbApi';

const Home = () => {
    const [popularMovies, setPopularMovies] = useState([]);
    const [actionMovies, setActionMovies] = useState([]);
    const [comedyMovies, setComedyMovies] = useState([]);

    const [heroMovie, setHeroMovie] = useState(null);

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                // Fetch different categories
                // OMDb search is by keyword.
                const popular = await searchMovies('Avengers');
                const action = await searchMovies('Batman');
                const comedy = await searchMovies('Comedy');


                if (popular?.Search) {
                    setPopularMovies(popular.Search);
                    // Set random movie as hero, or the first one
                    const randomIdx = Math.floor(Math.random() * popular.Search.length);
                    setHeroMovie(popular.Search[randomIdx]);
                }

                if (action?.Search) setActionMovies(action.Search);
                if (comedy?.Search) setComedyMovies(comedy.Search);


            } catch (error) {
                console.error("Failed to fetch movies", error);
            }
        };

        fetchMovies();
    }, []);

    return (
        <div className="bg-netflix-black min-h-screen pb-8">
            <Navbar />
            <HeroBanner movie={heroMovie} />

            <div className="mt-[-100px] relative z-10 md:mt-[-150px]">
                <MovieRow title="Popular on BingeBox" movies={popularMovies} />
                <MovieRow title="Action Movies" movies={actionMovies} />
                <MovieRow title="Comedies" movies={comedyMovies} />

            </div>
        </div>
    );
};

export default Home;
