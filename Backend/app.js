
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

// Routes
const authRoutes = require("./modules/auth/authRoutes");
const hospitalRoutes = require("./modules/hospital/hospitalRoutes");
const bookingRoutes = require("./modules/booking/bookingRoutes");

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  }),
);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Health Check Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "WaitLess Backend is running!",
  });
});

// Authentication Routes
app.use("/api/v1/auth", authRoutes);

// Hospital Routes
app.use("/api/v1/hospitals", hospitalRoutes);

// Appointment Booking Routes
app.use("/api/v1/appointments", bookingRoutes);

module.exports = app;
