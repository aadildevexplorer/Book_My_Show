import { useNavigate } from "react-router-dom";

function MovieCard({ movie }) {
  const navigate = useNavigate();

  return (
    <div className="w-full max-w-sm mx-auto group relative overflow-hidden rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-red-500/20">
      
      <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition duration-500"></div>

      {/* Poster */}
      <div className="relative h-52 sm:h-60 md:h-72 lg:h-80 overflow-hidden">
        <img
          src={
            movie.poster ||
            "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba"
          }
          alt={movie.title}
          className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute top-3 right-3 bg-red-500 text-white text-xs sm:text-sm font-semibold px-3 py-1 rounded-full shadow-lg">
          {movie.language}
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative p-4 sm:p-5 md:p-6">
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-white line-clamp-1">
          {movie.title}
        </h2>

        <div className="mt-3 space-y-2">
          <p className="text-gray-300 text-sm sm:text-base flex items-center gap-2">
            <span>🎬</span>
            <span className="truncate">{movie.genre}</span>
          </p>

          <p className="text-gray-300 text-sm sm:text-base flex items-center gap-2">
            <span>⏱️</span>
            {movie.duration} mins
          </p>
        </div>

        <button
          onClick={() => navigate(`/movie/${movie._id}`)}
          className="mt-5 w-full bg-gradient-to-r from-red-500 to-red-700 text-white font-semibold py-2.5 sm:py-3 rounded-2xl shadow-lg hover:shadow-red-500/40 hover:scale-105 transition duration-300"
        >
          View Details
        </button>
      </div>
    </div>
  );
}

export default MovieCard;