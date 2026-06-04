import Post from "../models/Post.js";


// CREATE POST
export const createPost = async (
  req,
  res
) => {
  try {
    const { title, content } =
      req.body;

    const post = await Post.create({
      title,
      content,
      author: req.user,
    });

    res.status(201).json(post);
  } catch (error) {
    res.status(500).json(error);
  }
};


// GET ALL POSTS
export const getPosts = async (
  req,
  res
) => {
  try {
    const posts = await Post.find()
      .populate("author", "name email")
      .sort({
        createdAt: -1,
      });

    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json(error);
  }
};


// GET SINGLE POST
export const getSinglePost =
  async (req, res) => {
    try {
      const post = await Post.findById(
        req.params.id
      ).populate(
        "author",
        "name email"
      );

      if (!post) {
        return res.status(404).json({
          message: "Post not found",
        });
      }

      res.status(200).json(post);
    } catch (error) {
      res.status(500).json(error);
    }
  };


// UPDATE POST
export const updatePost = async (
  req,
  res
) => {
  try {
    const post = await Post.findById(
      req.params.id
    );

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    // Only author can update
    if (
      post.author.toString() !==
      req.user
    ) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    post.title =
      req.body.title || post.title;

    post.content =
      req.body.content ||
      post.content;

    const updatedPost =
      await post.save();

    res.status(200).json(updatedPost);
  } catch (error) {
    res.status(500).json(error);
  }
};


// DELETE POST
export const deletePost = async (
  req,
  res
) => {
  try {
    const post = await Post.findById(
      req.params.id
    );

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    // Only author can delete
    if (
      post.author.toString() !==
      req.user
    ) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    await post.deleteOne();

    res.status(200).json({
      message: "Post deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};