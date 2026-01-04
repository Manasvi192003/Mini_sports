import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();        // clears token + credentials
    navigate("/login");
  };

  return (
    <nav className="w-full flex justify-between items-center px-8 py-4 bg-black/60 backdrop-blur-md border-b border-gray-800">
      <h1 className="text-xl font-bold text-blue-400">MiniSports</h1>

      <div className="space-x-6 text-white">
        <Link to="/matches" className="hover:text-blue-400">
          Matches
        </Link>
        <Link to="/favorites" className="hover:text-blue-400">
          Favorites
        </Link>
        <button
          onClick={handleLogout}
          className="text-red-400 hover:text-red-500"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
