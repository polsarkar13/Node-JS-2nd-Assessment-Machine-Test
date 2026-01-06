require("dotenv").config();

const mongoose = require("mongoose");

const Databaseconnect = async () => {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("DataBase Connected");
  } catch (error) {
    console.log(error.message);
  }
};

module.exports =Databaseconnect