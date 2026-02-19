import { useNavigate } from 'react-router-dom';
import { Play, Info } from 'lucide-react';

const HeroBanner = ({ movie }) => {
    const navigate = useNavigate();

    if (!movie) return (
        <div className="w-full h-[50vh] md:h-[80vh] bg-netflix-dark animate-pulse"></div>
    );

    return (
        <div className="relative w-full h-[60vh] md:h-[85vh] text-white">
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src={movie.Poster}
                    alt={movie.Title}
                    className="w-full h-full object-cover object-top opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-transparent to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />
            </div>

            {/* Content */}
            <div className="absolute bottom-[20%] left-4 md:left-8 max-w-xl p-4">
                <h1 className="text-3xl md:text-6xl font-bold mb-4 drop-shadow-lg">
                    {movie.Title}
                </h1>
                <p className="text-gray-300 text-sm md:text-lg mb-6 line-clamp-3 drop-shadow-md">
                    {movie.Plot || "Watch this amazing movie explicitly selected for you. Dive into the world of entertainment with Netflix-style streaming."}
                </p>

                <div className="flex gap-4">
                    <button
                        onClick={() => navigate(`/watch/${movie.Title}`)}
                        className="flex items-center gap-2 bg-white text-black px-6 py-2 rounded font-bold hover:bg-white/90 transition-colors"
                    >
                        <Play className="fill-black w-5 h-5" /> Play
                    </button>
                    <button
                        onClick={() => navigate(`/movie/${movie.imdbID}`)}
                        className="flex items-center gap-2 bg-gray-500/70 text-white px-6 py-2 rounded font-bold hover:bg-gray-500/50 transition-colors"
                    >
                        <Info className="w-5 h-5" /> More Info
                    </button>
                </div>
            </div>
        </div>
    );
};

export default HeroBanner;
