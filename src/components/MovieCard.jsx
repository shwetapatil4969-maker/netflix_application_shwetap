import { useNavigate } from 'react-router-dom';

const MovieCard = ({ movie }) => {
    const navigate = useNavigate();

    return (
        <div
            className="relative flex-none w-[160px] md:w-[200px] aspect-[2/3] cursor-pointer transition-transform duration-300 hover:scale-110 hover:z-10 group"
            onClick={() => navigate(`/movie/${movie.imdbID}`)}
        >
            <img
                src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster'}
                alt={movie.Title}
                className="w-full h-full object-cover rounded-sm"
            />

            {/* Hover Info Overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2 rounded-sm">
                <h3 className="text-white text-sm font-bold truncate">{movie.Title}</h3>
                <p className="text-gray-300 text-xs">{movie.Year}</p>
            </div>
        </div>
    );
};

export default MovieCard;
