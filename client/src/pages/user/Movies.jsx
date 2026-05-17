import { useEffect, useState } from "react";
import api from "../../api/axios";
import MovieCard from "../../components/MovieCard";
import Navbar from "../../components/Navbar";
import Loader from "../../components/Loader";
import { Film } from "lucide-react";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const res = await api.get("/admin/movie/movies");
      setMovies(res.data.movies);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 text-white">
        {/* Hero Section */}
        <div className="text-center px-4 sm:px-6 pt-10 sm:pt-14 pb-10">
          <div className="flex justify-center mb-4">
            <div className="bg-red-500/20 p-4 rounded-2xl">
              <Film size={40} className="text-red-400" />
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold">
            Now Showing 🎬
          </h1>

          <p className="text-gray-400 mt-4 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            Book tickets for the latest blockbuster movies with a premium cinema
            experience
          </p>
        </div>

        {/* Movies Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pb-12">
          {movies.length === 0 ? (
            <div className="text-center mt-20">
              <h2 className="text-2xl font-bold text-gray-300">
                No Movies Available
              </h2>
              <p className="text-gray-500 mt-3">Please check back later 🍿</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {movies.map((movie) => (
                <MovieCard key={movie._id} movie={movie} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Movies;
