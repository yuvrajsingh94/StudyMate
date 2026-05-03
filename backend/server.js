import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import { submitContactForm } from "./controllers/contactController.js";

const app = express();

// 🔥 Connect DB
connectDB();

// 🔐 Security Middleware
app.use(helmet());

// 🌐 CORS (FIXED)
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// 📝 Logging (DEV)
app.use(morgan("dev"));

// 🚫 Rate Limiting (VERY IMPORTANT)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 mins
  max: 100, // limit each IP
  message: "Too many requests, please try again later.",
});
app.use("/api", limiter);

// 🧠 Body Parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// 🏠 Health Route
app.get("/", (req, res) => {
  res.send("StudyMate Server is running 🚀");
});

// 📦 Routes
app.use("/api/auth", authRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/user", userRoutes);
app.post("/api/contact", submitContactForm);

// ❌ 404 Handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// 🚨 Global Error Handler (VERY IMPORTANT)
app.use((err, req, res, next) => {
  console.error("ERROR:", err.message);

  res.status(err.status || 500).json({
    message: err.message || "Server Error",
  });
});

// 🚀 Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});