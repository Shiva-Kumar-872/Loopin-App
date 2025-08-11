// src/app.js
import "dotenv/config";
import express from "express";
import mongoose from "mongoose";

import postRouter from "./routes/post.route.js";
import "./config/cloudinary.config.js";

const { NODE_ENV, MONGO_URI } = process.env;

if (!MONGO_URI) {
  console.error("❌ MONGO_URI is undefined");
  process.exit(1);
}

const app = express();
app.use(express.json());

app.use("/posts", postRouter);

app.get("/", (_req, res) =>
  res.json({ status: "ok", env: NODE_ENV, timestamp: new Date() })
);

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });

export default app;
