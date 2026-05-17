const expressAsyncHandler = require("express-async-handler");
const Show = require("../model/Show");
const Booking = require("../model/Booking");

const LOCK_DURATION = 2 * 60 * 1000;

// PRICE CALCULATOR
const calculatePrice = (seats) => {
  let total = 0;

  seats.forEach((seat) => {
    if (seat >= 1 && seat <= 10) total += 150;
    else if (seat >= 11 && seat <= 20) total += 180;
    else if (seat >= 21 && seat <= 30) total += 200;
  });

  return total;
};

// LOCK SEATS
const lockSeats = expressAsyncHandler(async (req, res) => {
  const { showId, seats, userId } = req.body;

  if (!showId || !seats?.length || !userId) {
    return res.status(400).json({
      success: false,
      message: "showId, seats and userId required",
    });
  }

  const show = await Show.findById(showId);

  if (!show) {
    return res.status(404).json({
      success: false,
      message: "Show not found",
    });
  }

  const now = new Date();
  const unavailable = [];

  seats.forEach((seatNo) => {
    const seat = show.seats.find((s) => s.seatNumber === seatNo);

    if (!seat) {
      unavailable.push(seatNo);
      return;
    }

    if (seat.lockExpiry && seat.lockExpiry < now) {
      seat.lockedBy = null;
      seat.lockExpiry = null;
    }

    if (
      seat.isBooked ||
      (seat.lockedBy && seat.lockedBy !== userId)
    ) {
      unavailable.push(seatNo);
    }
  });

  if (unavailable.length) {
    return res.status(409).json({
      success: false,
      message: "Seats unavailable",
      unavailable,
    });
  }

  seats.forEach((seatNo) => {
    const seat = show.seats.find((s) => s.seatNumber === seatNo);

    seat.lockedBy = userId;
    seat.lockExpiry = new Date(Date.now() + LOCK_DURATION);
  });

  await show.save();

  res.status(200).json({
    success: true,
    message: "Seats locked for 2 minutes",
  });
});

// BOOK SEATS
const bookSeats = expressAsyncHandler(async (req, res) => {
  const { showId, seats, userId } = req.body;

  if (!showId || !seats?.length || !userId) {
    return res.status(400).json({
      success: false,
      message: "showId, seats and userId required",
    });
  }

  const show = await Show.findById(showId);

  if (!show) {
    return res.status(404).json({
      success: false,
      message: "Show not found",
    });
  }

  const now = new Date();

  for (const seatNo of seats) {
    const seat = show.seats.find((s) => s.seatNumber === seatNo);

    if (!seat || seatNo < 1 || seatNo > 30) {
      return res.status(400).json({
        success: false,
        message: `Invalid seat ${seatNo}`,
      });
    }

    if (seat.lockExpiry && seat.lockExpiry < now) {
      seat.lockedBy = null;
      seat.lockExpiry = null;
    }

    if (seat.isBooked) {
      return res.status(409).json({
        success: false,
        message: `Seat ${seatNo} already booked`,
      });
    }

    if (seat.lockedBy && seat.lockedBy !== userId) {
      return res.status(409).json({
        success: false,
        message: `Seat ${seatNo} locked by another user`,
      });
    }
  }

  seats.forEach((seatNo) => {
    const seat = show.seats.find((s) => s.seatNumber === seatNo);

    seat.isBooked = true;
    seat.lockedBy = null;
    seat.lockExpiry = null;
  });

  const totalPrice = calculatePrice(seats);

  const booking = await Booking.create({
    showId,
    movieId: show.movieId,
    userId,
    seats,
    totalPrice,
  });

  await show.save();

  res.status(201).json({
    success: true,
    message: "Booking successful",
    booking,
  });
});

module.exports = {
  lockSeats,
  bookSeats,
};