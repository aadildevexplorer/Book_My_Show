import { BrowserRouter, Routes, Route } from "react-router-dom";

import Movies from "./pages/user/Movies";
import MovieDetails from "./pages/user/MovieDetails";
import SeatSelection from "./pages/user/SeatSelection";
import BookingSuccess from "./pages/user/BookingSuccess";
import BookingHistory from "./pages/user/BookingHistory";

import AddMovie from "./pages/admin/AddMovie";
import AddShow from "./pages/admin/AddShow";
import AdminMovies from "./pages/admin/AdminMovies";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* User */}
        <Route path="/" element={<Movies />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/seats/:showId" element={<SeatSelection />} />
        <Route path="/success" element={<BookingSuccess />} />
        <Route path="/history" element={<BookingHistory />} />

        {/* Admin */}
        <Route path="/admin/add-movie" element={<AddMovie />} />
        <Route path="/admin/add-show" element={<AddShow />} />
        <Route path="/admin/movies" element={<AdminMovies />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;