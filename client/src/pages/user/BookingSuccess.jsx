import { useLocation, Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import {
  CheckCircle2,
  Ticket,
  IndianRupee,
  Home,
  Film,
  Clock3,
} from "lucide-react";

function BookingSuccess() {
  const { state } = useLocation();

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-green-950 px-4 py-10 flex items-center justify-center">
        <div className="w-full max-w-3xl bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
          <div className="flex justify-center mb-6">
            <div className="bg-green-500/20 p-5 rounded-full">
              <CheckCircle2 size={80} className="text-green-400" />
            </div>
          </div>

          <h1 className="text-center text-4xl font-extrabold text-white">
            Booking Successful 🎉
          </h1>

          <div className="mt-8 space-y-4">
            <div className="bg-white/5 p-4 rounded-2xl flex gap-4">
              <Film className="text-red-400" />
              <div>
                <p className="text-gray-400">Movie</p>
                <p className="text-white font-bold">{state?.movieTitle}</p>
              </div>
            </div>

            <div className="bg-white/5 p-4 rounded-2xl flex gap-4">
              <Clock3 className="text-blue-400" />
              <div>
                <p className="text-gray-400">Show Time</p>
                <p className="text-white font-bold">{state?.showTime}</p>
              </div>
            </div>

            <div className="bg-white/5 p-4 rounded-2xl flex gap-4">
              <Ticket className="text-yellow-400" />
              <div>
                <p className="text-gray-400">Seats</p>
                <p className="text-white font-bold">
                  {state?.seats?.join(", ")}
                </p>
              </div>
            </div>

            <div className="bg-white/5 p-4 rounded-2xl">
              <p className="text-gray-400 mb-3">Price Breakdown</p>

              {state?.priceBreakdown?.map((item) => (
                <div
                  key={item.seat}
                  className="flex justify-between text-white mb-2"
                >
                  <span>Seat {item.seat}</span>
                  <span>₹{item.price}</span>
                </div>
              ))}
            </div>

            <div className="bg-green-500/10 p-4 rounded-2xl flex gap-4">
              <IndianRupee className="text-green-400" />
              <div>
                <p className="text-gray-400">Total</p>
                <p className="text-white text-2xl font-bold">
                  ₹{state?.totalPrice}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link
              to="/"
              className="flex-1 bg-red-600 text-white py-3 rounded-2xl text-center font-bold"
            >
              <Home className="inline mr-2" />
              Back to Movies
            </Link>

            <Link
              to="/history"
              className="flex-1 bg-white/10 border border-white/20 text-white py-3 rounded-2xl text-center font-bold"
            >
              View Bookings
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default BookingSuccess;
