import { Link } from "react-router-dom";

const PageNotFound = () => {
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col justify-center items-center text-white">
      <h1 className="text-8xl font-bold text-red-500">404</h1>

      <h2 className="text-3xl mt-4 font-semibold">
        Page Not Found
      </h2>

      <p className="text-gray-400 mt-2">
        Sorry, the page you are looking for doesn't exist.
      </p>

      <Link
        to="/"
        className="mt-8 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg transition"
      >
        Go to Home
      </Link>
    </div>
  );
};

export default PageNotFound;