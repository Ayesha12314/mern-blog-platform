import { useState } from "react";
import API from "../services/api";

function CreatePost() {

  const [formData, setFormData] =
    useState({
      title: "",
      content: "",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (
    e
  ) => {
    e.preventDefault();

    try {

      const token =
        localStorage.getItem(
          "token"
        );

      const res = await API.post(
        "/posts",
        formData,
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      alert("Post Created");

      console.log(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex justify-center mt-10">

      <form
        onSubmit={handleSubmit}
        className="w-[500px] bg-white shadow-lg p-6 rounded"
      >

        <h2 className="text-2xl font-bold mb-4">
          Create Post
        </h2>

        <input
          type="text"
          name="title"
          placeholder="Title"
          className="w-full border p-2 mb-3"
          onChange={handleChange}
        />

        <textarea
          name="content"
          placeholder="Content"
          rows="6"
          className="w-full border p-2 mb-3"
          onChange={handleChange}
        />

        <button
          className="bg-black text-white px-4 py-2 w-full"
        >
          Publish
        </button>

      </form>
    </div>
  );
}

export default CreatePost;