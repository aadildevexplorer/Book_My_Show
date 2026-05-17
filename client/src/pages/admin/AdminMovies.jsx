import { useEffect, useState } from "react";
import api from "../../api/axios";
import Navbar from "../../components/Navbar";
import { Film, Clock3, Languages, ShieldCheck } from "lucide-react";
import { toast } from "react-toastify";

function AdminMovies() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const res = await api.get("/admin/movie/movies");
      setMovies(res.data.movies);
    } catch (error) {
      console.log(error);
      toast.error("Failed to load movies");
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 text-white px-4 sm:px-6 md:px-8 py-10">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex justify-center mb-4">
            <div className="bg-red-500/20 p-4 rounded-2xl">
              <ShieldCheck size={36} className="text-red-400" />
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Admin Movies 🎬
          </h1>

          <p className="text-gray-400 mt-3">
            Manage all movies in your cinema dashboard
          </p>
        </div>

        {/* Empty State */}
        {movies.length === 0 ? (
          <div className="text-center mt-20">
            <Film size={80} className="mx-auto text-red-500 mb-4" />
            <h2 className="text-2xl font-bold text-gray-300">
              No Movies Found
            </h2>
            <p className="text-gray-500 mt-3">
              Add movies to start managing your cinema 🍿
            </p>
          </div>
        ) : (
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {movies.map((movie) => (
              <div
                key={movie._id}
                className="group bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl hover:-translate-y-2 hover:shadow-red-500/20 transition-all duration-500"
              >
                {/* Poster */}
                <div className="relative h-48 overflow-hidden rounded-2xl mb-5">
                  <img
                    src={
                      movie.poster ||
                      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba"
                    }
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>
                </div>

                {/* Title */}
                <h2 className="text-xl font-bold text-white line-clamp-1">
                  {movie.title}
                </h2>

                {/* Info */}
                <div className="mt-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <Film className="text-red-400" size={18} />
                    <span className="text-gray-300">{movie.genre}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Clock3 className="text-yellow-400" size={18} />
                    <span className="text-gray-300">{movie.duration} mins</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Languages className="text-blue-400" size={18} />
                    <span className="text-gray-300">{movie.language}</span>
                  </div>
                </div>

                {/* Status Badge */}
                <div className="mt-5">
                  <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
                    Active
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default AdminMovies;
