//imports
const express = require('express');
const mongoose = require('mongoose');
const taskRoutes = require('./routes');

//create express & middleware
const app = express();
app.use(express.json());

//constants
const PORT = 3000;
const mongoUri = 'mongodb://localhost:27017/taskdb';

//mongodb connection
const connectDB = async () => {
  try {
    await mongoose.connect(mongoUri);
    console.log("I MongoDB connected");
  } catch (err) {
    console.error("mongoDB connection error:", err);
    process.exit(1);
  }
}

//use task routes
app.use('/', taskRoutes);

connectDB();

//fire-up the server
  app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
  })