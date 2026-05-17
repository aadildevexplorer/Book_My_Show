import { useEffect, useState } from "react";
import api from "../../api/axios";
import Navbar from "../../components/Navbar";
import { Ticket, IndianRupee, CalendarDays, Film, Clock3 } from "lucide-react";

function BookingHistory() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await api.get("/admin/history/bookings/user_001");
      setBookings(res.data.bookings);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-extrabold text-white">
            Booking History 🎟️
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {bookings.map((booking) => (
            <div
              key={booking._id}
              className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6"
            >
              <div className="space-y-4">
                <div className="flex gap-3">
                  <Film className="text-red-400" />
                  <div>
                    <p className="text-gray-400">Movie</p>
                    <p className="text-white font-bold">
                      {booking.movieId?.title || "Movie"}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Clock3 className="text-blue-400" />
                  <div>
                    <p className="text-gray-400">Show Time</p>
                    <p className="text-white">
                      {booking.showId?.time || "N/A"}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Ticket className="text-yellow-400" />
                  <div>
                    <p className="text-gray-400">Seats</p>
                    <p className="text-white">{booking.seats.join(", ")}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <IndianRupee className="text-green-400" />
                  <div>
                    <p className="text-gray-400">Total</p>
                    <p className="text-white text-xl font-bold">
                      ₹{booking.totalPrice}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <CalendarDays className="text-purple-400" />
                  <div>
                    <p className="text-gray-400">Booking Date</p>
                    <p className="text-white">
                      {new Date(booking.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default BookingHistory;
