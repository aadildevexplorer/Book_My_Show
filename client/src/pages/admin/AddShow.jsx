import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import Navbar from "../../components/Navbar";
import { toast } from "react-toastify";
import { Clapperboard, Clock3, PlusCircle } from "lucide-react";

function AddShow() {
  const [movies, setMovies] = useState([]);
  const [movieId, setMovieId] = useState("");
  const [time, setTime] = useState("");

  const navigate = useNavigate();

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!movieId || !time) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      await api.post("/admin/show/shows", {
        movieId,
        time,
        totalSeats: 30,
      });

      toast.success("Show created successfully 🎬");

      setMovieId("");
      setTime("");

      navigate(`/movie/${movieId}`);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-blue-950 px-4 sm:px-6 py-10">
        <div className="max-w-2xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-10">
            <div className="flex justify-center mb-4">
              <div className="bg-blue-500/20 p-4 rounded-2xl">
                <Clapperboard className="text-blue-400" size={36} />
              </div>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
              Add New Show 🍿
            </h1>

            <p className="text-gray-400 mt-3">
              Create movie show timings for bookings
            </p>
          </div>

          {/* Form */}
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Movie Select */}
              <div>
                <label className="text-gray-300 mb-2 block font-medium">
                  Select Movie
                </label>

                <select
                  value={movieId}
                  onChange={(e) => setMovieId(e.target.value)}
                  className="w-full bg-white/10 border border-white/20 text-white p-4 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="" className="text-black">
                    Select Movie
                  </option>

                  {movies.map((movie) => (
                    <option
                      key={movie._id}
                      value={movie._id}
                      className="text-black"
                    >
                      {movie.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Show Time */}
              <div>
                <label className="text-gray-300 mb-2 block font-medium">
                  Show Time
                </label>

                <div className="relative">
                  <Clock3
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-400"
                    size={20}
                  />

                  <input
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    placeholder="7:00 PM"
                    className="w-full pl-12 bg-white/10 border border-white/20 text-white placeholder-gray-400 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Seats */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <p className="text-gray-400 text-sm">Total Seats</p>
                <p className="text-white text-xl font-bold">30 Seats</p>
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-blue-500 to-indigo-700 text-white py-4 rounded-2xl font-bold text-lg hover:scale-105 hover:shadow-blue-500/30 shadow-xl transition duration-300"
              >
                <PlusCircle size={22} />
                Add Show
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default AddShow;