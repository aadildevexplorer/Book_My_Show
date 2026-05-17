const expressAsyncHandler = require("express-async-handler");
const Booking = require("../model/Booking");

const getBookingHistory = expressAsyncHandler(async (req, res) => {
  const { userId } = req.params;

  if (!userId) {
    return res.status(400).json({
      success: false,
      message: "User ID required",
    });
  }

  const bookings = await Booking.find({ userId })
    .populate("movieId", "title genre language")
    .populate("showId", "time")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: bookings.length,
    bookings,
  });
});

module.exports = {
  getBookingHistory,
};