const expressAsyncHandler = require("express-async-handler");
const Show = require("../model/Show");
const Movie = require("../model/Movie");

// GET ALL MOVIES
const getMovies = expressAsyncHandler(async (req, res) => {
  const movies = await Movie.find().sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: movies.length,
    movies,
  });
});

// GET SINGLE MOVIE
const getMovieById = expressAsyncHandler(async (req, res) => {
  const movie = await Movie.findById(req.params.id);

  if (!movie) {
    return res.status(404).json({
      success: false,
      message: "Movie not found",
    });
  }

  res.status(200).json({
    success: true,
    movie,
  });
});

// GET SHOWS BY MOVIE
const getShowsByMovie = expressAsyncHandler(async (req, res) => {
  const shows = await Show.find({
    movieId: req.params.movieId,
  }).populate("movieId", "title");

  res.status(200).json({
    success: true,
    count: shows.length,
    shows,
  });
});

module.exports = {
  getMovies,
  getMovieById,
  getShowsByMovie,
};