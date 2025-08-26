import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import mongoose from "mongoose";

import otpRoutes from "./routes/otpRoutes.js";
import userRoutes from "./routes/userRoutes.js";   // ✅ import new routes

const app = express();

// ✅ Middleware
app.use(cors({
  origin: "http://localhost:3000", // frontend URL
  methods: "GET,POST,PUT,DELETE",
  credentials: true
}));
app.use(express.json());

// ✅ Mount routes with prefix
app.use("/api", otpRoutes);
app.use("/api", userRoutes);

mongoose.connect(process.env.MONGODB_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.error("❌ MongoDB error:", err));

app.get("/", (req, res) => {
  res.send("Backend is running!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
