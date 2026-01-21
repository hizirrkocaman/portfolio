import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-24 text-center">
      <h1 className="text-6xl font-bold text-gray-800">404</h1>

      <p className="text-lg text-gray-600">
        404 😕 Böyle bir sayfa bulunmuyor.
      </p>

      <div className="flex gap-4">
        <Link
          to="/"
          className=" bg-white shadow rounded-xl px-6 py-3 hover:text-white transition hover:bg-indigo-400"
        >
          Ana sayfa
        </Link>
        <Link
          to="/projects"
          className=" bg-white shadow rounded-xl px-6 py-3 hover:text-white transition hover:bg-indigo-400"
        >
          Projeler
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
