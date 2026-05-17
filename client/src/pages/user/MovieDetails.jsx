import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import Navbar from "../../components/Navbar";
import Loader from "../../components/Loader";
import { Clock3, Languages, Film, Users, CalendarDays } from "lucide-react";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMovieDetails();
  }, []);

  const fetchMovieDetails = async () => {
    try {
      const movieRes = await api.get(`/admin/movie/movies/${id}`);
      const showsRes = await api.get(`/admin/show/shows/${id}`);
      setMovie(movieRes.data.movie);
      setShows(showsRes.data.shows);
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
        <div className="relative h-[400px] sm:h-[500px] md:h-[600px]">
          <img
            src={
              movie.poster ||
              "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba"
            }
            alt={movie.title}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>

          <div className="absolute bottom-10 left-6 sm:left-10 max-w-3xl">
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold">
              {movie.title}
            </h1>

            <p className="mt-4 text-gray-300 text-sm sm:text-base md:text-lg line-clamp-3">
              {movie.description}
            </p>
          </div>
        </div>

        {/* Movie Details */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl">
              <h2 className="text-2xl font-bold mb-6">Movie Details</h2>

              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <Film className="text-red-400" />
                  <div>
                    <p className="text-gray-400 text-sm">Genre</p>
                    <p className="font-semibold">{movie.genre}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Clock3 className="text-yellow-400" />
                  <div>
                    <p className="text-gray-400 text-sm">Duration</p>
                    <p className="font-semibold">{movie.duration} mins</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Languages className="text-blue-400" />
                  <div>
                    <p className="text-gray-400 text-sm">Language</p>
                    <p className="font-semibold">{movie.language}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Users className="text-green-400" />
                  <div>
                    <p className="text-gray-400 text-sm">Cast</p>
                    <p className="font-semibold">{movie.cast?.join(", ")}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Shows */}
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <CalendarDays className="text-red-400" />
                Available Shows
              </h2>

              {shows.length === 0 ? (
                <p className="text-gray-400">No shows available</p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {shows.map((show) => (
                    <button
                      key={show._id}
                      onClick={() => navigate(`/seats/${show._id}`)}
                      className="bg-gradient-to-r from-red-500 to-red-700 text-white py-3 rounded-2xl font-semibold hover:scale-105 hover:shadow-red-500/40 shadow-lg transition duration-300"
                    >
                      {show.time}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default MovieDetails;
