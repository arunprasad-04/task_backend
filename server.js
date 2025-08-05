const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

dotenv.config();
const app = express();

// Middleware
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB Connected..."))
  .catch(err => console.error(err));

// Routes
app.use("/api/auth", require("./routes/authRoutes")); // <-- Important

// Server
app.listen(4000, () => console.log("Server running on port 4000"));
