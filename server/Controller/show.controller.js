const expressAsyncHandler = require("express-async-handler");
const Show = require("../model/Show");
const Movie = require("../model/Movie");

// CREATE SHOW
const createShow = expressAsyncHandler(async (req, res) => {
  const { movieId, time, totalSeats } = req.body;

  if (!movieId || !time || !totalSeats) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  const movieExists = await Movie.findById(movieId);

  if (!movieExists) {
    return res.status(404).json({
      success: false,
      message: "Movie not found",
    });
  }

  const seats = [];

  for (let i = 1; i <= totalSeats; i++) {
    seats.push({
      seatNumber: i,
      isBooked: false,
      lockedBy: null,
      lockExpiry: null,
    });
  }

  const show = await Show.create({
    movieId,
    time,
    totalSeats,
    seats,
  });

  res.status(201).json({
    success: true,
    message: "Show created successfully",
    show,
  });
});

// GET ALL SHOWS
const getAllShows = expressAsyncHandler(async (req, res) => {
  const shows = await Show.find().populate("movieId", "title genre");

  res.status(200).json({
    success: true,
    count: shows.length,
    shows,
  });
});
const getShowsByMovieId = expressAsyncHandler(async (req, res) => {
  const shows = await Show.find({
    movieId: req.params.movieId,
  });

  res.status(200).json({
    success: true,
    shows,
  });
});
module.exports = {
  createShow,
  getAllShows,
  getShowsByMovieId,
};
