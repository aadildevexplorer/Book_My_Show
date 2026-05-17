const express = require("express");
const {
  getBookingHistory,
} = require("../Controller/history.controller");

const router = express.Router();

router.get("/bookings/:userId", getBookingHistory);

module.exports = router;