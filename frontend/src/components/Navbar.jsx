import { Link } from "react-router-dom";

function Navbar() {

  const token =
    localStorage.getItem("token");

  const logout = () => {

    localStorage.removeItem("token");

    window.location.reload();
  };

  return (

    <nav className="bg-white shadow-md px-10 py-5 flex justify-between items-center">

      <Link to="/">
        <h1 className="text-3xl font-bold text-blue-600">
          Blogify
        </h1>
      </Link>

      <div className="flex items-center gap-6 text-lg">

        <Link to="/">
          Home
        </Link>

        {!token && (
          <>
            <Link to="/login">
              Login
            </Link>

            <Link to="/register">
              Register
            </Link>
          </>
        )}

        {token && (
          <>
            <Link
              to="/create"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              Create Post
            </Link>

            <button
              onClick={logout}
              className="bg-red-500 text-white px-4 py-2 rounded-lg"
            >
              Logout
            </button>
          </>
        )}

      </div>

    </nav>
  );
}

export default Navbar;