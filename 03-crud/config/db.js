const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/crud");
    console.log("connect to db");
  } catch (error) {
    console.log("Error in DB", error);
  }
};

module.exports = connectDB;
