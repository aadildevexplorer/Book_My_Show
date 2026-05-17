const express = require("express");
const {
  createShow,
  getAllShows,
  getShowsByMovieId,
} = require("../Controller/show.controller");

const router = express.Router();

router.post("/shows", createShow);
router.get("/shows", getAllShows);
router.get("/shows/:movieId", getShowsByMovieId);
module.exports = router;