// src/app.js

// 1. Load .env variables immediately
import "dotenv/config";

import express from "express";
import mongoose from "mongoose";

// 2. Extract and validate critical env vars
const {
  NODE_ENV,
  MONGO_URI,
  ARCJET_KEY,
  // any other keys you need…
} = process.env;

if (!MONGO_URI) {
  console.error("❌ MONGO_URI is undefined. Check your .env file!");
  process.exit(1);
}

if (!ARCJET_KEY) {
  console.error("❌ ARCJET_KEY is undefined. Check your .env file!");
  process.exit(1);
}

// 3. Initialize Express
const app = express();

// 4. Global middleware
app.use(express.json());

// 5. Connect to MongoDB
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });

// 6. Example route to verify server is running
app.get("/", (_req, res) => {
  res.send({
    status: "ok",
    env: NODE_ENV,
    timestamp: new Date().toISOString(),
  });
});

// 7. Export the configured app (no .listen() here)
export default app;
