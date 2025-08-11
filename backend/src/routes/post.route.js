// src/routes/post.route.js

import express from "express";
import { arcjetMiddleware } from "../middleware/arcjet.middleware.js";
import {
  getPosts,
  getPost,
  getUserPosts,
  createPost,
  likePost,
  deletePost,
} from "../controllers/post.controller.js";

const router = express.Router();

// Apply Arcjet middleware (function) before each handler
router.get("/",    arcjetMiddleware, getPosts);
router.get("/:postId", arcjetMiddleware, getPost);
router.get("/user/:username", arcjetMiddleware, getUserPosts);
router.post("/",   arcjetMiddleware, createPost);
router.put("/:postId/like", arcjetMiddleware, likePost);
router.delete("/:postId",  arcjetMiddleware, deletePost);

export default router;
