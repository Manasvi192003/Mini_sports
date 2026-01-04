import cardImages from "../util/cardImages";

export default function MatchCard({ match, index, showTime = false }) {
  const image = cardImages[index % cardImages.length];

  return (
    <div className="group relative min-w-[260px] h-[340px] bg-gray-900 rounded-2xl overflow-hidden shadow-xl hover:scale-105 transition">

      {/* CARD IMAGE */}
      <img
        src={image}
        alt="match"
        className="h-44 w-full object-cover"
      />

      {/* HOVER OVERLAY */}
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
        <button className="px-6 py-3 bg-blue-600 rounded-full font-semibold">
          ▶ Watch Now
        </button>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold">
          {match.team_a} vs {match.team_b}
        </h3>

        <p className="text-sm text-gray-400">
          {match.sport} • {match.league}
        </p>

        {/* TIME ONLY FOR UPCOMING */}
        {showTime && (
          <p className="mt-3 text-blue-400 text-sm">
            🕒 {new Date(match.start_time).toLocaleString()}
          </p>
        )}
      </div>
    </div>
  );
}
