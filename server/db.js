const expressAsyncHandler = require("express-async-handler");
const mongoose = require("mongoose");

const connectDB = expressAsyncHandler(async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.name}`);
  } catch (error) {
    console.log("Database connection error:", conn.connection.error);
    process.exit(1);
  }
});

module.exports = connectDB;