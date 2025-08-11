// src/controllers/post.controller.js

import asyncHandler from "express-async-handler";
import Post from "../models/post.model.js";
import User from "../models/user.model.js";
import { getAuth } from "@clerk/express";
import cloudinary from "../config/cloudinary.js";
import Notification from "../models/notification.model.js";
import Comment from "../models/comment.model.js";

export const getPosts = asyncHandler(async (req, res) => {
  // ... your existing getPosts code
});

export const getPost = asyncHandler(async (req, res) => {
  // ... your existing getPost code
});

export const getUserPosts = asyncHandler(async (req, res) => {
  // ... your existing getUserPosts code
});

export const createPost = asyncHandler(async (req, res) => {
  // ... your existing createPost code
});

export const likePost = asyncHandler(async (req, res) => {
  // ... your existing likePost code
});

export const deletePost = asyncHandler(async (req, res) => {
  // ... your existing deletePost code
});
