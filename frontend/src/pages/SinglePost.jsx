import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
} from "react-router-dom";

import API from "../services/api";

function SinglePost() {

  const { id } = useParams();

  const [post, setPost] =
    useState(null);

  const [comment, setComment] =
    useState("");

  const [comments, setComments] =
    useState([]);

  // FETCH SINGLE POST
  useEffect(() => {

    const fetchPost =
      async () => {

        try {

          const res =
            await API.get(
              `/posts/${id}`
            );

          setPost(res.data);

        } catch (error) {
          console.log(error);
        }
      };

    fetchPost();

  }, [id]);

  // FETCH COMMENTS
  useEffect(() => {

    const fetchComments =
      async () => {

        try {

          const res =
            await API.get(
              `/comments/${id}`
            );

          setComments(res.data);

        } catch (error) {
          console.log(error);
        }
      };

    fetchComments();

  }, [id]);

  // ADD COMMENT
  const handleComment =
    async (e) => {

      e.preventDefault();

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const res =
          await API.post(
            "/comments",
            {
              text: comment,
              postId: id,
            },
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        setComments([
          ...comments,
          res.data,
        ]);

        setComment("");

      } catch (error) {
        console.log(error);
      }
    };

  if (!post) {
    return (
      <h1 className="p-10">
        Loading...
      </h1>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-10">

      <h1 className="text-4xl font-bold">
        {post.title}
      </h1>

      <p className="text-gray-500 mt-2">
        By:
        {" "}
        {post.author?.name}
      </p>

      <p className="mt-6 text-lg">
        {post.content}
      </p>

      {/* COMMENTS */}

      <div className="mt-10">

        <h2 className="text-2xl font-bold mb-4">
          Comments
        </h2>

        <form
          onSubmit={handleComment}
          className="mb-6"
        >

          <textarea
            value={comment}
            onChange={(e) =>
              setComment(
                e.target.value
              )
            }
            placeholder="Write comment..."
            className="w-full border p-3"
            rows="4"
          />

          <button
            className="bg-black text-white px-4 py-2 mt-3"
          >
            Add Comment
          </button>

        </form>

        {/* COMMENT LIST */}

        <div className="space-y-4">

          {comments.map((c) => (

            <div
              key={c._id}
              className="border p-4 rounded"
            >

              <p>
                {c.text}
              </p>

              <p className="text-sm text-gray-500 mt-2">
                By:
                {" "}
                {c.user?.name}
              </p>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default SinglePost;