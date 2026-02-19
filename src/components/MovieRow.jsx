import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard';

const MovieRow = ({ title, movies }) => {
    const rowRef = useRef(null);

    const slide = (offset) => {
        if (rowRef.current) {
            rowRef.current.scrollLeft += offset;
        }
    };

    if (!movies || movies.length === 0) return null;

    return (
        <div className="mb-8 px-4 md:px-8 group">
            <h2 className="text-white text-xl md:text-2xl font-bold mb-4">{title}</h2>

            <div className="relative">
                <button
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-black/50 p-2 rounded-full opacity-0 group-hover:opacity-100 hover:bg-white/20 transition-all hidden md:block"
                    onClick={() => slide(-500)}
                >
                    <ChevronLeft className="w-6 h-6 text-white" />
                </button>

                <div
                    ref={rowRef}
                    className="flex gap-4 overflow-x-scroll no-scrollbar scroll-smooth py-4 pl-1"
                >
                    {movies.map((movie) => (
                        <MovieCard key={movie.imdbID} movie={movie} />
                    ))}
                </div>

                <button
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-black/50 p-2 rounded-full opacity-0 group-hover:opacity-100 hover:bg-white/20 transition-all hidden md:block"
                    onClick={() => slide(500)}
                >
                    <ChevronRight className="w-6 h-6 text-white" />
                </button>
            </div>
        </div>
    );
};

export default MovieRow;
