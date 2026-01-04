import { useNavigate } from "react-router-dom";

export default function FavoritesCard() {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate("/favorites")}
      className="mx-8 mb-10 cursor-pointer group"
    >
      <div className="
        bg-gradient-to-br from-blue-600/20 to-purple-600/20
        border border-blue-500/30
        rounded-2xl p-6
        flex items-center justify-between
        hover:scale-[1.02] transition
        shadow-xl
      ">
        <div>
          <h2 className="text-2xl font-bold text-white">
            ⭐ Your Favorite Matches
          </h2>
          <p className="text-gray-300 mt-1">
            View all matches you’ve saved
          </p>
        </div>

        <button className="
          px-6 py-3 rounded-full
          bg-blue-600 text-white font-semibold
          group-hover:bg-blue-700 transition
        ">
          View →
        </button>
      </div>
    </div>
  );
}
