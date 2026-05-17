const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const errorHandler = require("./middleware/errorHandler");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// CORS
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// DB connection
connectDB();

// Test route
app.get("/", (req, res) => {
  res.json({
    msg: "Welcome to the Movies API",
  });
});

// Routes
app.use("/api/admin/history", require("./route/historyRoute"));
app.use("/api/admin/movie", require("./route/movieRoute"));
app.use("/api/admin/show", require("./route/showRoute"));
app.use("/api/admin/booking", require("./route/bookingRoute"));

// Error handler
app.use(errorHandler);

// Server start
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
