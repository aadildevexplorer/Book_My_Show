function SeatGrid({ seats, selectedSeats, handleSeatClick }) {
  return (
    <div className="mt-10">
      {/* Screen */}
      <div className="mb-10 flex flex-col items-center">
        <div className="w-full max-w-3xl h-5 bg-gradient-to-r from-gray-300 via-white to-gray-300 rounded-full shadow-[0_0_40px_rgba(255,255,255,0.6)]"></div>
        <p className="text-gray-400 text-sm mt-3 tracking-[0.3em] uppercase">
          Screen This Way
        </p>
      </div>

      {/* Seat Legend */}
      <div className="flex flex-wrap justify-center gap-4 mb-8 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-md bg-white border border-green-400"></div>
          <span className="text-gray-300">Available</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-md bg-blue-500"></div>
          <span className="text-gray-300">Selected</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-md bg-red-500"></div>
          <span className="text-gray-300">Booked</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-md bg-gray-500"></div>
          <span className="text-gray-300">Locked</span>
        </div>
      </div>

      {/* Seats */}
      <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-3 sm:gap-4 max-w-5xl mx-auto">
        {seats.map((seat) => {
          const isSelected = selectedSeats.includes(seat.seatNumber);

          let seatClasses =
            "bg-white border-green-400 text-black hover:scale-110 hover:shadow-green-400/40";

          if (seat.isBooked) {
            seatClasses =
              "bg-red-500 border-red-500 text-white cursor-not-allowed";
          } else if (seat.lockedBy) {
            seatClasses =
              "bg-gray-500 border-gray-500 text-white cursor-not-allowed";
          } else if (isSelected) {
            seatClasses =
              "bg-blue-500 border-blue-500 text-white scale-105 shadow-lg shadow-blue-500/40";
          }

          return (
            <button
              key={seat.seatNumber}
              disabled={seat.isBooked || seat.lockedBy}
              onClick={() => handleSeatClick(seat)}
              className={`
                border-2 rounded-xl
                h-14 w-full
                text-sm sm:text-base
                font-bold
                transition-all duration-300
                ${seatClasses}
              `}
            >
              {seat.seatNumber}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default SeatGrid;