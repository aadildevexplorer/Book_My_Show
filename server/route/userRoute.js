const express = require("express");
const {
  getMovies,
  getMovieById,
  getShowsByMovie,
} = require("../Controller/user.controller");

const router = express.Router();

router.get("/movies", getMovies);
router.get("/movies/:id", getMovieById);
router.get("/shows/:movieId", getShowsByMovie);

module.exports = router;
