import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { getMovieDetails } from '../services/omdbApi';
import { ArrowLeft, Play, Calendar, Star, Clock, Info } from 'lucide-react';

const MovieDetails = () => {
    const { imdbID } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const data = await getMovieDetails(imdbID);
                setMovie(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        if (imdbID) fetchDetails();
    }, [imdbID]);

    if (loading) return (
        <div className="h-screen w-full flex items-center justify-center bg-netflix-black text-white">
            Loading...
        </div>
    );

    if (!movie) return (
        <div className="h-screen w-full flex items-center justify-center bg-netflix-black text-white">
            Movie not found
        </div>
    );

    return (
        <div className="bg-netflix-black min-h-screen text-white">
            <Navbar />

            <div className="relative w-full h-[60vh] md:h-[70vh]">
                <div className="absolute inset-0">
                    <img
                        src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/1200x800'}
                        alt={movie.Title}
                        className="w-full h-full object-cover opacity-50"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-netflix-black/50 to-transparent" />
                </div>

                <div className="absolute bottom-0 left-0 p-4 md:p-8 w-full max-w-4xl">
                    <button
                        onClick={() => navigate(-1)}
                        className="mb-4 flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5" /> Back
                    </button>

                    <h1 className="text-4xl md:text-6xl font-bold mb-2">{movie.Title}</h1>

                    <div className="flex flex-wrap items-center gap-4 text-sm md:text-base text-gray-300 mb-6">
                        <span className="flex items-center gap-1 text-green-500 font-bold">
                            <Star className="w-4 h-4 fill-green-500" /> {movie.imdbRating}
                        </span>
                        <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" /> {movie.Year}
                        </span>
                        <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" /> {movie.Runtime}
                        </span>
                        <span className="border border-gray-500 px-2 rounded text-xs">{movie.Rated}</span>
                    </div>

                    <div className="flex gap-4 mb-6">
                        <button
                            onClick={() => navigate(`/watch/${movie.Title}`)}
                            className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded font-bold hover:bg-white/90 transition-colors"
                        >
                            <Play className="fill-black w-5 h-5" /> Play
                        </button>
                    </div>

                    <p className="text-lg text-gray-200 mb-6 leading-relaxed max-w-2xl">
                        {movie.Plot}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-400">
                        <div>
                            <span className="text-gray-500">Genres:</span> {movie.Genre}
                        </div>
                        <div>
                            <span className="text-gray-500">Director:</span> {movie.Director}
                        </div>
                        <div>
                            <span className="text-gray-500">Cast:</span> {movie.Actors}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieDetails;
