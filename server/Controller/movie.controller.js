const expressAsyncHandler = require("express-async-handler");
const Movie = require("../model/Movie");

// CREATE MOVIE
const createMovie = expressAsyncHandler(async (req, res) => {
  const { title, description, duration, genre, releaseDate, cast, language } =
    req.body;

  // validations
  if (
    !title ||
    !description ||
    !duration ||
    !genre ||
    !releaseDate ||
    !cast ||
    !language
  ) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  if (duration <= 0) {
    return res.status(400).json({
      success: false,
      message: "Duration must be positive",
    });
  }

  const movie = await Movie.create({
    title,
    description,
    duration,
    genre,
    releaseDate,
    cast,
    language,
  });

  res.status(201).json({
    success: true,
    message: "Movie created successfully",
    movie,
  });
});

// GET ALL MOVIES
const getAllMovies = expressAsyncHandler(async (req, res) => {
  const movies = await Movie.find().sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: movies.length,
    movies,
  });
});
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
module.exports = {
  createMovie,
  getAllMovies,
  getMovieById,
};
