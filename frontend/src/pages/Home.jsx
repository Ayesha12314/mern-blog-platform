import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Home() {

  const [posts, setPosts] =
    useState([]);

  useEffect(() => {

    const fetchPosts =
      async () => {

        try {

          const res =
            await API.get("/posts");

          setPosts(res.data);

        } catch (error) {
          console.log(error);
        }
      };

    fetchPosts();

  }, []);

  return (

    <div className="max-w-6xl mx-auto py-10 px-6">

      <div className="text-center mb-12">

        <h1 className="text-5xl font-bold text-gray-800">
          Discover Stories
        </h1>

        <p className="text-gray-500 mt-4 text-lg">
          Read modern blogs from creators around the world
        </p>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {posts.map((post) => (

          <div
            key={post._id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300"
          >

            <div className="p-6">

              <h2 className="text-2xl font-bold text-gray-800">
                {post.title}
              </h2>

              <p className="text-gray-600 mt-4">
                {post.content.slice(0, 120)}...
              </p>

              <div className="flex justify-between items-center mt-6">

                <p className="text-sm text-gray-500">
                  By {post.author?.name}
                </p>

                <Link
                  to={`/post/${post._id}`}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                >
                  Read More
                </Link>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Home;