import Comment from "../models/Comment.js";


// ADD COMMENT
export const addComment = async (
  req,
  res
) => {
  try {
    const { text, postId } =
      req.body;

    const comment =
      await Comment.create({
        text,
        postId,
        userId: req.user,
      });

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json(error);
  }
};


// GET COMMENTS FOR POST
export const getComments =
  async (req, res) => {
    try {
      const comments =
        await Comment.find({
          postId: req.params.postId,
        })
          .populate(
            "userId",
            "name email"
          )
          .sort({
            createdAt: -1,
          });

      res
        .status(200)
        .json(comments);
    } catch (error) {
      res.status(500).json(error);
    }
  };


// DELETE COMMENT
export const deleteComment =
  async (req, res) => {
    try {
      const comment =
        await Comment.findById(
          req.params.id
        );

      if (!comment) {
        return res
          .status(404)
          .json({
            message:
              "Comment not found",
          });
      }

      // Only owner can delete
      if (
        comment.userId.toString() !==
        req.user
      ) {
        return res
          .status(401)
          .json({
            message:
              "Unauthorized",
          });
      }

      await comment.deleteOne();

      res.status(200).json({
        message:
          "Comment deleted",
      });
    } catch (error) {
      res.status(500).json(error);
    }
  };