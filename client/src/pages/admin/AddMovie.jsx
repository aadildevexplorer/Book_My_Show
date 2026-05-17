import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import Navbar from "../../components/Navbar";
import { toast } from "react-toastify";
import { Film, PlusCircle } from "lucide-react";

function AddMovie() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    duration: "",
    genre: "",
    releaseDate: "",
    cast: "",
    language: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/admin/movie/movies", {
        ...formData,
        duration: Number(formData.duration),
        cast: formData.cast.split(",").map((item) => item.trim()),
      });

      toast.success("Movie added successfully 🎬");

      navigate(`/movie/${res.data.movie._id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 px-4 sm:px-6 py-10">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="flex justify-center mb-4">
              <div className="bg-red-500/20 p-4 rounded-2xl">
                <Film className="text-red-400" size={36} />
              </div>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
              Add New Movie 🎬
            </h1>

            <p className="text-gray-400 mt-3">
              Manage your movie catalog like a pro
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Movie Title"
                className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-400 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-red-500"
              />

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Movie Description"
                rows="4"
                className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-400 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-red-500 resize-none"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <input
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  placeholder="Duration (mins)"
                  className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-400 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-red-500"
                />

                <input
                  name="genre"
                  value={formData.genre}
                  onChange={handleChange}
                  placeholder="Genre"
                  className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-400 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <input
                  type="date"
                  name="releaseDate"
                  value={formData.releaseDate}
                  onChange={handleChange}
                  className="w-full bg-white/10 border border-white/20 text-white p-4 rounded-2xl outline-none focus:ring-2 focus:ring-red-500"
                />

                <input
                  name="language"
                  value={formData.language}
                  onChange={handleChange}
                  placeholder="Language"
                  className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-400 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <input
                name="cast"
                value={formData.cast}
                onChange={handleChange}
                placeholder="Cast (comma separated)"
                className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-400 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-red-500"
              />

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-red-500 to-red-700 text-white py-4 rounded-2xl font-bold text-lg hover:scale-105 hover:shadow-red-500/30 shadow-xl transition duration-300"
              >
                <PlusCircle size={22} />
                Add Movie
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default AddMovie;