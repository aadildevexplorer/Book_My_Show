const express = require("express");
const {
  createMovie,
  getAllMovies,
  getMovieById,
} = require("../Controller/movie.controller");

const router = express.Router();

router.post("/movies", createMovie);
router.get("/movies/:id", getMovieById);
router.get("/movies", getAllMovies);

module.exports = router;
