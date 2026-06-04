import express from "express";

import {
  createPost,
  getPosts,
  getSinglePost,
  updatePost,
  deletePost,
} from "../controllers/postController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();


// CREATE POST
router.post(
  "/",
  protect,
  createPost
);


// GET ALL POSTS
router.get("/", getPosts);


// GET SINGLE POST
router.get("/:id", getSinglePost);


// UPDATE POST
router.put(
  "/:id",
  protect,
  updatePost
);


// DELETE POST
router.delete(
  "/:id",
  protect,
  deletePost
);

export default router;