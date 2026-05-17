const express = require("express");
const {
  lockSeats,
  bookSeats,
} = require("../Controller/booking.controller");

const router = express.Router();

router.post("/seats/lock", lockSeats);
router.post("/book", bookSeats);

module.exports = router;