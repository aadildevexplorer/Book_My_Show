import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import Navbar from "../../components/Navbar";
import SeatGrid from "../../components/SeatGrid";
import Loader from "../../components/Loader";
import { toast } from "react-toastify";
import { Ticket, IndianRupee, Sparkles } from "lucide-react";

function SeatSelection() {
  const { showId } = useParams();
  const navigate = useNavigate();

  const [show, setShow] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);

  useEffect(() => {
    fetchShow();
  }, []);

  const fetchShow = async () => {
    try {
      const res = await api.get(`/show/${showId}`);
      setShow(res.data.show);
    } catch (error) {
      toast.error("Failed to load seats");
    }
  };

  const handleSeatClick = (seat) => {
    if (seat.isBooked || seat.lockedBy) return;

    setSelectedSeats((prev) =>
      prev.includes(seat.seatNumber)
        ? prev.filter((s) => s !== seat.seatNumber)
        : [...prev, seat.seatNumber],
    );
  };

  const getSeatPrice = (seat) => {
    if (seat <= 10) return 150;
    if (seat <= 20) return 180;
    return 200;
  };

  const totalPrice = selectedSeats.reduce(
    (sum, seat) => sum + getSeatPrice(seat),
    0,
  );

  const handleBooking = async () => {
    try {
      await api.post("/seats/lock", {
        showId,
        seats: selectedSeats,
        userId: "user_001",
      });

      const res = await api.post("/book", {
        showId,
        seats: selectedSeats,
        userId: "user_001",
      });

      navigate("/success", {
        state: {
          ...res.data.booking,
          movieTitle: show.movieId?.title,
          showTime: show.time,
          priceBreakdown: selectedSeats.map((seat) => ({
            seat,
            price: getSeatPrice(seat),
          })),
        },
      });
    } catch (error) {
      toast.error(error.response?.data?.message || "Booking failed");
    }
  };

  if (!show) return <Loader />;

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 text-white px-4 sm:px-6 md:px-10 py-10">
        <div className="text-center mb-10">
          <div className="flex justify-center mb-4">
            <div className="bg-red-500/20 p-4 rounded-2xl">
              <Sparkles className="text-red-400" size={36} />
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Select Your Seats 🎬
          </h1>

          <p className="text-gray-400 mt-3">
            {show.movieId?.title} • {show.time}
          </p>
        </div>

        <SeatGrid
          seats={show.seats}
          selectedSeats={selectedSeats}
          handleSeatClick={handleSeatClick}
        />

        <div className="max-w-3xl mx-auto mt-10">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Ticket className="text-red-400" />
              Booking Summary
            </h2>

            <div className="space-y-5">
              <div>
                <p className="text-gray-400 text-sm">Selected Seats</p>
                <p className="text-white text-lg font-semibold">
                  {selectedSeats.length
                    ? selectedSeats.join(", ")
                    : "No seats selected"}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <IndianRupee className="text-yellow-400" />
                <div>
                  <p className="text-gray-400 text-sm">Total Amount</p>
                  <p className="text-2xl font-bold text-white">₹{totalPrice}</p>
                </div>
              </div>

              <button
                disabled={!selectedSeats.length}
                onClick={handleBooking}
                className="w-full mt-4 bg-gradient-to-r from-green-500 to-emerald-700 text-white py-4 rounded-2xl font-bold text-lg"
              >
                Book Now 🍿
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default SeatSelection;
