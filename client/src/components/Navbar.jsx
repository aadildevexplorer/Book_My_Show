import { Link } from "react-router-dom";
import { useState } from "react";
import { Menu, X, Film, History, Shield, PlusCircle, Clapperboard } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    {
      name: "Movies",
      path: "/",
      icon: <Film size={18} />,
    },
    {
      name: "History",
      path: "/history",
      icon: <History size={18} />,
    },
    {
      name: "Admin Movies",
      path: "/admin/movies",
      icon: <Shield size={18} />,
    },
    {
      name: "Add Movie",
      path: "/admin/add-movie",
      icon: <PlusCircle size={18} />,
    },
    {
      name: "Add Show",
      path: "/admin/add-show",
      icon: <Clapperboard size={18} />,
    },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl shadow-2xl">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent"
        >
          BookMyShow Lite++
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-3">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-gray-300 hover:text-white hover:bg-white/10 transition duration-300"
            >
              {link.icon}
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-white"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 pb-6 flex flex-col gap-3 bg-black/90 backdrop-blur-xl">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-red-500/20 transition"
            >
              {link.icon}
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;